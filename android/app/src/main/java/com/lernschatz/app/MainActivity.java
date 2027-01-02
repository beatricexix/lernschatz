package com.lernschatz.app;

import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.graphics.pdf.PdfDocument;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Log;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.Toast;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryProductDetailsResult;
import com.android.billingclient.api.QueryPurchasesParams;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity implements PurchasesUpdatedListener {
    private BillingClient billingClient;
    private GoogleAuthBridge authBridge;
    private CloudSyncBridge cloudSyncBridge;
    private ScannerBridge scannerBridge;
    private TTSBridge ttsBridge;
    private OfflineAiBridge offlineAiBridge;
    // 7-day offline subscription grace (signed, no-backup, Keystore HMAC)
    private OfflineGraceStore graceStore;
    private ConnectivityManager.NetworkCallback graceNetworkCallback;
    private volatile boolean lastGraceOnline = false;
    private volatile boolean billingConnecting = false;
    private static final String BILLING_TAG = "LernSchatzBilling";
    private static final String BASE_PLAN_MONTHLY = "monatlich";
    private static final int MAX_RECONNECT_ATTEMPTS = 6;
    private final Handler billingHandler = new Handler(Looper.getMainLooper());
    private int reconnectAttempts = 0;
    private boolean reconnectScheduled = false;
    private volatile boolean destroyed = false;
    // purchase tapped while Billing is not connected: kept and started after reconnect
    private String pendingPurchaseId = null;
    private String pendingPurchaseType = null;
    private volatile String activeSubPurchaseToken = null;
    private volatile String activeSubProductId = null;
    private volatile String[][] activeSubPurchases = new String[0][];

    private static final Map<String, Integer> SUB_MAP = new HashMap<>();
    private static final Map<String, Integer> INAPP_MAP = new HashMap<>();
    private static final Set<String> FAMILY_LOW_SUBS = new LinkedHashSet<>();
    private static final Set<String> FAMILY_HIGH_SUBS = new LinkedHashSet<>();
    private static final Set<String> FAMILY_LEGACY_SUBS = new LinkedHashSet<>();
    private static final Set<String> FAMILY_SUBS = new LinkedHashSet<>();

    static {
        // New 12-plan structure: 4 single-child plans
        SUB_MAP.put("sub_single_k1", 1);
        SUB_MAP.put("sub_single_k2", 2);
        SUB_MAP.put("sub_single_k3", 3);
        SUB_MAP.put("sub_single_k4", 4);
        // Legacy single-child plans (backward compatibility for active testers)
        SUB_MAP.put("sub_klasse_1", 1);
        SUB_MAP.put("sub_klasse_2", 2);
        SUB_MAP.put("sub_klasse_3", 3);
        SUB_MAP.put("sub_klasse_4", 4);

        // New 12-plan structure: 8 family plans (low: max grade 1-2; high: max grade 3-4)
        FAMILY_LOW_SUBS.add("sub_family_2_low");
        FAMILY_LOW_SUBS.add("sub_family_3_low");
        FAMILY_LOW_SUBS.add("sub_family_4_low");
        FAMILY_LOW_SUBS.add("sub_family_5_low");

        FAMILY_HIGH_SUBS.add("sub_family_2_high");
        FAMILY_HIGH_SUBS.add("sub_family_3_high");
        FAMILY_HIGH_SUBS.add("sub_family_4_high");
        FAMILY_HIGH_SUBS.add("sub_family_5_high");

        // Legacy family plans (backward compatibility for active testers)
        FAMILY_LEGACY_SUBS.add("sub_familie_2");
        FAMILY_LEGACY_SUBS.add("sub_familie_3");
        FAMILY_LEGACY_SUBS.add("sub_familie_4");
        FAMILY_LEGACY_SUBS.add("sub_familie_5");
        FAMILY_LEGACY_SUBS.add("sub_familie_6plus");

        FAMILY_SUBS.addAll(FAMILY_LOW_SUBS);
        FAMILY_SUBS.addAll(FAMILY_HIGH_SUBS);
        FAMILY_SUBS.addAll(FAMILY_LEGACY_SUBS);

        INAPP_MAP.put("inapp_klasse_1", 1);
        INAPP_MAP.put("inapp_klasse_2", 2);
        INAPP_MAP.put("inapp_klasse_3", 3);
        INAPP_MAP.put("inapp_klasse_4", 4);
    }

    // On Home, let the background continue behind the status and system navigation areas.
    // The web menu keeps its icons above that area.
    private boolean homeBottomExtended = false;
    private volatile int homeInsetLeft = 0;
    private volatile int homeInsetTop = 0;
    private volatile int homeInsetRight = 0;
    private volatile int homeInsetBottom = 0;

    private void applyHomeInsets() {
        View content = findViewById(android.R.id.content);
        if (content != null) {
            content.setPadding(homeInsetLeft, homeBottomExtended ? 0 : homeInsetTop, homeInsetRight,
                    homeBottomExtended ? 0 : homeInsetBottom);
        }
    }

    public class HomeSceneBridge {
        private boolean saved = false;
        private boolean previousContrast = true;
        private int previousColor = Color.TRANSPARENT;

        @JavascriptInterface
        public float getBottomInset() {
            return homeInsetBottom / getResources().getDisplayMetrics().density;
        }

        @JavascriptInterface
        public float getTopInset() {
            return homeInsetTop / getResources().getDisplayMetrics().density;
        }

        @JavascriptInterface
        public void setHomeVisible(final boolean home) {
            runOnUiThread(() -> {
                if (destroyed || homeBottomExtended == home) return;
                homeBottomExtended = home;
                applyHomeInsets();
                if (Build.VERSION.SDK_INT >= 29) {
                    if (home) {
                        if (!saved) {
                            previousContrast = getWindow().isNavigationBarContrastEnforced();
                            previousColor = getWindow().getNavigationBarColor();
                            saved = true;
                        }
                        getWindow().setNavigationBarColor(Color.TRANSPARENT);
                        getWindow().setNavigationBarContrastEnforced(false);
                    } else if (saved) {
                        getWindow().setNavigationBarColor(previousColor);
                        getWindow().setNavigationBarContrastEnforced(previousContrast);
                        saved = false;
                    }
                }
            });
        }
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS
                | android.view.WindowManager.LayoutParams.FLAG_TRANSLUCENT_NAVIGATION);
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) {
            getWindow().setStatusBarContrastEnforced(false);
        }
        if (Build.VERSION.SDK_INT >= 28) {
            android.view.WindowManager.LayoutParams attrs = getWindow().getAttributes();
            attrs.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= 30
                    ? android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
                    : android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(attrs);
        }

        // Edge-to-edge safe insets for Android 15+ (API 35+) and display cutouts
        View content = findViewById(android.R.id.content);
        if (content != null) {
            // Dark header colour behind the status bar, light page colour behind the gesture area
            content.setBackground(new android.graphics.drawable.Drawable() {
                private final Paint paint = new Paint();
                @Override public void draw(Canvas canvas) {
                    android.graphics.Rect b = getBounds();
                    paint.setColor(Color.parseColor("#fefce8"));
                    canvas.drawRect(b, paint);
                    paint.setColor(Color.parseColor("#1e1b4b"));
                    canvas.drawRect(b.left, b.top, b.right, b.top + b.height() / 2, paint);
                }
                @Override public void setAlpha(int alpha) {}
                @Override public void setColorFilter(android.graphics.ColorFilter colorFilter) {}
                @Override public int getOpacity() { return android.graphics.PixelFormat.OPAQUE; }
            });
            ViewCompat.setOnApplyWindowInsetsListener(content, (v, insets) -> {
                Insets bars = insets.getInsets(
                    WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                int previousBottom = homeInsetBottom;
                int previousTop = homeInsetTop;
                homeInsetLeft = bars.left;
                homeInsetTop = bars.top;
                homeInsetRight = bars.right;
                homeInsetBottom = bars.bottom;
                v.setPadding(bars.left, homeBottomExtended ? 0 : bars.top, bars.right, homeBottomExtended ? 0 : bars.bottom);
                if ((previousBottom != bars.bottom || previousTop != bars.top) && getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().evaluateJavascript(
                        "(function(){try{window.dispatchEvent(new Event('lernschatz:insets'));}catch(e){}})()", null);
                }
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(content);
        }
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setAppearanceLightStatusBars(false);
            controller.setAppearanceLightNavigationBars(true);
        }

        // Android Back button: close modal/test/sheet -> go to Start tab -> exit
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().evaluateJavascript(
                        "(function(){ try { return (typeof window.LernSchatzBack==='function') ? !!window.LernSchatzBack() : false; } catch(_) { return false; } })()",
                        val -> {
                            if (!"true".equals(val)) {
                                setEnabled(false);
                                getOnBackPressedDispatcher().onBackPressed();
                                setEnabled(true);
                            }
                        }
                    );
                } else {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                    setEnabled(true);
                }
            }
        });

        PendingPurchasesParams pendingParams = PendingPurchasesParams.newBuilder()
            .enableOneTimeProducts()
            .build();

        billingClient = BillingClient.newBuilder(this)
            .setListener(this)
            .enablePendingPurchases(pendingParams)
            .enableAutoServiceReconnection()
            .build();

        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().addJavascriptInterface(new HomeSceneBridge(), "LernSchatzHomeScene");
            getBridge().getWebView().addJavascriptInterface(new BillingBridge(), "LernSchatzBilling");
            authBridge = new GoogleAuthBridge(this);
            getBridge().getWebView().addJavascriptInterface(authBridge, "LernSchatzAuth");
            // stable alias: the JS wrapper replaces window.LernSchatzAuth with its own API object
            getBridge().getWebView().addJavascriptInterface(authBridge, "LernSchatzAuthNative");
            cloudSyncBridge = new CloudSyncBridge(this, getBridge().getWebView());
            authBridge.setCloudSyncBridge(cloudSyncBridge);
            getBridge().getWebView().addJavascriptInterface(cloudSyncBridge, "LernSchatzCloudSync");
            scannerBridge = new ScannerBridge(this);
            getBridge().getWebView().addJavascriptInterface(scannerBridge, "LernSchatzScanner");
            // Native Text-to-Speech for "Anhören" / Tap-to-Listen / read-aloud (WebView speechSynthesis is unreliable)
            ttsBridge = new TTSBridge(this, getBridge().getWebView());
            getBridge().getWebView().addJavascriptInterface(ttsBridge, "LernSchatzTTSNative");
            offlineAiBridge = new OfflineAiBridge(this, getBridge().getWebView());
            getBridge().getWebView().addJavascriptInterface(offlineAiBridge, "LernSchatzOfflineAI");
            graceStore = new OfflineGraceStore(this);
            registerGraceNetworkCallback();
            try {
                getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false);
            } catch (Throwable ignored) {}
        }

        connectAndQuery();
    }

    @Override
    public void onResume() {
        super.onResume();
        pushGraceStatusToWeb();
        if (billingClient != null) {
            if (billingClient.isReady()) {
                queryActivePurchases();
            } else {
                connectAndQuery();
            }
        }
    }

    @Override
    public void onPause() {
        // leaving the app / switching apps: silence any running Anhören / Tap-to-Listen speech
        if (ttsBridge != null) ttsBridge.stop();
        if (cloudSyncBridge != null) cloudSyncBridge.flushPending();
        super.onPause();
    }

    @Override
    public void onDestroy() {
        destroyed = true;
        billingHandler.removeCallbacksAndMessages(null);
        if (authBridge != null) authBridge.cancelPending();
        if (cloudSyncBridge != null) cloudSyncBridge.destroy();
        if (scannerBridge != null) scannerBridge.destroy();
        if (ttsBridge != null) ttsBridge.shutdown();
        if (offlineAiBridge != null) offlineAiBridge.destroy();
        unregisterGraceNetworkCallback();
        if (billingClient != null) {
            billingClient.endConnection();
        }
        super.onDestroy();
    }

    private void connectAndQuery() {
        if (billingClient == null || billingConnecting || destroyed) return;
        if (billingClient.isReady()) {
            onBillingReady();
            return;
        }
        billingConnecting = true;
        billingClient.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(@NonNull BillingResult result) {
                billingConnecting = false;
                if (result.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                    reconnectAttempts = 0;
                    onBillingReady();
                } else {
                    Log.w(BILLING_TAG, "Billing setup failed, code=" + result.getResponseCode());
                    // Transient / offline: never revoke here, keep grace window evaluation.
                    pushGraceStatusToWeb();
                    scheduleReconnect();
                }
            }

            @Override
            public void onBillingServiceDisconnected() {
                billingConnecting = false;
                // Billing 8 auto-reconnects on the next API call; also retry with backoff.
                scheduleReconnect();
            }
        });
    }

    private void onBillingReady() {
        queryActivePurchases();
        queryProductPrices();
        String id;
        String type;
        synchronized (this) {
            id = pendingPurchaseId;
            type = pendingPurchaseType;
            pendingPurchaseId = null;
            pendingPurchaseType = null;
        }
        if (id != null) startPurchase(id, type, 0);
    }

    private void scheduleReconnect() {
        if (destroyed || reconnectScheduled) return;
        if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
            boolean hadPending;
            synchronized (this) {
                hadPending = pendingPurchaseId != null;
                pendingPurchaseId = null;
                pendingPurchaseType = null;
            }
            if (hadPending) notifyPurchaseUnavailable();
            return;
        }
        long delay = Math.min(30000L, 1000L << reconnectAttempts);
        reconnectAttempts++;
        reconnectScheduled = true;
        billingHandler.postDelayed(() -> {
            reconnectScheduled = false;
            if (destroyed || billingClient == null) return;
            if (billingClient.isReady()) {
                reconnectAttempts = 0;
                onBillingReady();
            } else {
                connectAndQuery();
            }
        }, delay);
    }

    private static boolean isDisconnectedCode(int code) {
        return code == BillingClient.BillingResponseCode.SERVICE_DISCONNECTED
            || code == BillingClient.BillingResponseCode.SERVICE_UNAVAILABLE;
    }

    private void queryActivePurchases() {
        if (billingClient == null) return;
        if (!billingClient.isReady()) {
            connectAndQuery();
            return;
        }
        Set<Integer> activeSubs = new LinkedHashSet<>();
        Set<String> activeSubSkus = new LinkedHashSet<>();
        Set<Integer> ownedGrades = new LinkedHashSet<>();
        final List<String[]> foundActiveSubs = new ArrayList<>();

        QueryPurchasesParams subParams = QueryPurchasesParams.newBuilder()
            .setProductType(BillingClient.ProductType.SUBS)
            .build();

        billingClient.queryPurchasesAsync(subParams, (res, list) -> {
            final boolean subsOk = res.getResponseCode() == BillingClient.BillingResponseCode.OK && list != null;
            if (subsOk) {
                for (Purchase p : list) {
                    if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                        acknowledgeIfNeeded(p);
                        rememberActiveSubscription(p, foundActiveSubs);
                        for (String sku : p.getProducts()) {
                            if (SUB_MAP.containsKey(sku)) {
                                activeSubs.add(SUB_MAP.get(sku));
                                activeSubSkus.add(sku);
                            } else if (FAMILY_LOW_SUBS.contains(sku)) {
                                activeSubs.add(1); activeSubs.add(2);
                                activeSubSkus.add(sku);
                            } else if (FAMILY_HIGH_SUBS.contains(sku) || FAMILY_LEGACY_SUBS.contains(sku)) {
                                activeSubs.add(1); activeSubs.add(2); activeSubs.add(3); activeSubs.add(4);
                                activeSubSkus.add(sku);
                            }
                        }
                    }
                }
            }

            QueryPurchasesParams inappParams = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP)
                .build();

            billingClient.queryPurchasesAsync(inappParams, (res2, list2) -> {
                final boolean inappOk = res2.getResponseCode() == BillingClient.BillingResponseCode.OK && list2 != null;
                if (inappOk) {
                    for (Purchase p : list2) {
                        if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                            acknowledgeIfNeeded(p);
                            for (String sku : p.getProducts()) {
                                if (INAPP_MAP.containsKey(sku)) ownedGrades.add(INAPP_MAP.get(sku));
                            }
                        }
                    }
                }
                final boolean validatedOnline = OfflineGraceStore.isValidatedOnline(MainActivity.this);
                boolean pendingSeen = false;
                if (subsOk && list != null) {
                    for (Purchase p : list) {
                        if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) pendingSeen = true;
                    }
                }
                if (graceStore != null) graceStore.setPending(pendingSeen);

                if (validatedOnline && subsOk) {
                    publishActiveSubscriptions(foundActiveSubs);
                    if (!activeSubSkus.isEmpty()) {
                        // Live online confirmation of at least one PURCHASED subscription: restart the 7-day window.
                        if (graceStore != null) {
                            List<String> skus = new ArrayList<>(activeSubSkus);
                            graceStore.recordOnlineVerified(skus, skus.get(0));
                        }
                        if (inappOk) {
                            pushEntitlementsToWeb(new ArrayList<>(activeSubs), new ArrayList<>(ownedGrades), new ArrayList<>(activeSubSkus));
                        }
                        pushGraceStatusToWeb();
                    } else {
                        // Online + OK + 0 active PURCHASED subscriptions: revoke subscription access to Demo now.
                        if (graceStore != null) graceStore.revokeToDemo();
                        // Subscriptions are gone; keep one-time purchases as last known if the INAPP query failed.
                        pushEntitlementsToWeb(new ArrayList<Integer>(), new ArrayList<>(ownedGrades), new ArrayList<String>());
                        notifyGraceRevokedToWeb();
                        pushGraceStatusToWeb();
                    }
                } else if (!validatedOnline && subsOk && inappOk) {
                    // Offline: queryPurchasesAsync only reads the Play cache. Never refresh the grace
                    // timestamp and never revoke from it; decide from the signed grace state instead.
                    JSONObject st = graceStore != null ? graceStore.evaluate(false) : null;
                    String status = st != null ? st.optString("status", OfflineGraceStore.STATUS_FREE) : OfflineGraceStore.STATUS_FREE;
                    boolean unlocked = OfflineGraceStore.STATUS_ACTIVE.equals(status) || OfflineGraceStore.STATUS_GRACE_WARNING.equals(status);
                    if (unlocked) {
                        publishActiveSubscriptions(foundActiveSubs);
                        if (!activeSubSkus.isEmpty()) {
                            pushEntitlementsToWeb(new ArrayList<>(activeSubs), new ArrayList<>(ownedGrades), new ArrayList<>(activeSubSkus));
                        }
                        // else: cached list empty but signed grace still valid -> keep / restore from signed state in JS.
                    } else {
                        // Grace expired / clock tampered / no signed state: subscription flags -> Demo, one-time purchases kept.
                        pushEntitlementsToWeb(new ArrayList<Integer>(), new ArrayList<>(ownedGrades), new ArrayList<String>());
                    }
                    pushGraceJsonToWeb(st);
                } else {
                    // Query failed (NETWORK_ERROR, SERVICE_UNAVAILABLE, SERVICE_DISCONNECTED, SERVICE_TIMEOUT ...):
                    // keep the last known entitlements, but still enforce the offline grace window.
                    Log.w(BILLING_TAG, "Purchase query failed or not validated online (subs ok=" + subsOk + ", inapp ok=" + inappOk
                        + ", online=" + validatedOnline
                        + ", codes " + res.getResponseCode() + "/" + res2.getResponseCode() + "); keeping last known entitlements within grace");
                    if (!validatedOnline || !subsOk) {
                        JSONObject st = graceStore != null ? graceStore.evaluate(validatedOnline) : null;
                        String status = st != null ? st.optString("status", OfflineGraceStore.STATUS_FREE) : OfflineGraceStore.STATUS_FREE;
                        boolean unlocked = OfflineGraceStore.STATUS_ACTIVE.equals(status) || OfflineGraceStore.STATUS_GRACE_WARNING.equals(status);
                        if (!unlocked && graceStore != null) {
                            // Grace over / tampered / no signed state: drop cached subscription flags to Demo (progress untouched).
                            notifyGraceRevokedToWeb();
                        }
                        pushGraceJsonToWeb(st);
                    }
                    if (isDisconnectedCode(res.getResponseCode()) || isDisconnectedCode(res2.getResponseCode())) {
                        scheduleReconnect();
                    }
                }
            });
        });
    }

    private void pushGraceStatusToWeb() {
        if (graceStore == null) return;
        boolean online = OfflineGraceStore.isValidatedOnline(this);
        pushGraceJsonToWeb(graceStore.evaluate(online));
    }

    private void pushGraceJsonToWeb(JSONObject st) {
        if (st == null) return;
        final String js = "(function(){try{if(typeof window.__lsOnOfflineGrace==='function'){window.__lsOnOfflineGrace("
            + JSONObject.quote(st.toString()) + ");}}catch(e){}})()";
        runOnUiThread(() -> {
            try {
                if (getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().evaluateJavascript(js, null);
                }
            } catch (Throwable ignored) {}
        });
    }

    private void notifyGraceRevokedToWeb() {
        final String js = "(function(){try{if(typeof window.__lsOnGraceRevoked==='function'){window.__lsOnGraceRevoked();}}catch(e){}})()";
        runOnUiThread(() -> {
            try {
                if (getBridge() != null && getBridge().getWebView() != null) {
                    getBridge().getWebView().evaluateJavascript(js, null);
                }
            } catch (Throwable ignored) {}
        });
    }

    /** Reconnect to validated internet -> live Play re-verification. */
    private void registerGraceNetworkCallback() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return;
            lastGraceOnline = OfflineGraceStore.isValidatedOnline(this);
            graceNetworkCallback = new ConnectivityManager.NetworkCallback() {
                @Override
                public void onCapabilitiesChanged(@NonNull Network network, @NonNull NetworkCapabilities caps) {
                    boolean online = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                        && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
                    boolean was = lastGraceOnline;
                    lastGraceOnline = online;
                    if (online && !was) {
                        billingHandler.post(() -> {
                            if (destroyed) return;
                            if (billingClient != null && billingClient.isReady()) queryActivePurchases();
                            else connectAndQuery();
                        });
                    } else if (!online && was) {
                        billingHandler.post(() -> pushGraceStatusToWeb());
                    }
                }

                @Override
                public void onLost(@NonNull Network network) {
                    lastGraceOnline = OfflineGraceStore.isValidatedOnline(MainActivity.this);
                    billingHandler.post(() -> pushGraceStatusToWeb());
                }
            };
            cm.registerDefaultNetworkCallback(graceNetworkCallback);
        } catch (Throwable t) {
            Log.w(BILLING_TAG, "grace network callback not registered: " + t);
            graceNetworkCallback = null;
        }
    }

    private void unregisterGraceNetworkCallback() {
        if (graceNetworkCallback == null) return;
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm != null) cm.unregisterNetworkCallback(graceNetworkCallback);
        } catch (Throwable ignored) {}
        graceNetworkCallback = null;
    }

    private void acknowledgeIfNeeded(Purchase purchase) {
        acknowledgeIfNeeded(purchase, 0);
    }

    private void acknowledgeIfNeeded(final Purchase purchase, final int attempt) {
        if (purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
        if (!purchase.isAcknowledged()) {
            Log.i(BILLING_TAG, "acknowledgePurchase started, products=" + purchase.getProducts()
                + ", attempt=" + attempt
                + ", ready=" + (billingClient != null && billingClient.isReady()));
            if (billingClient == null) return;
            AcknowledgePurchaseParams params = AcknowledgePurchaseParams.newBuilder()
                .setPurchaseToken(purchase.getPurchaseToken())
                .build();
            billingClient.acknowledgePurchase(params, r -> {
                int code = r.getResponseCode();
                if (code == BillingClient.BillingResponseCode.OK) {
                    Log.i(BILLING_TAG, "acknowledgePurchase succeeded, products=" + purchase.getProducts());
                    return;
                }
                Log.w(BILLING_TAG, "acknowledgePurchase failed, code=" + code + ", attempt=" + attempt
                    + ", message=" + r.getDebugMessage());
                if (code == BillingClient.BillingResponseCode.ITEM_NOT_OWNED) return;
                if (attempt < 8 && !destroyed) {
                    // retry for about 2 minutes; otherwise the next start re-queries and acknowledges again
                    long delay = Math.min(30000L, 3000L * (attempt + 1));
                    billingHandler.postDelayed(() -> acknowledgeIfNeeded(purchase, attempt + 1), delay);
                }
            });
        }
    }

    private static final String INTRO_OFFER_ID = "intro-50-m1";

    // Picks the plain base plan ("monatlich", no offerId) for regular recurring price display.
    private static ProductDetails.SubscriptionOfferDetails pickBaseMonthlyOffer(ProductDetails details) {
        List<ProductDetails.SubscriptionOfferDetails> offers = details.getSubscriptionOfferDetails();
        if (offers == null || offers.isEmpty()) return null;
        ProductDetails.SubscriptionOfferDetails anyMonthly = null;
        for (ProductDetails.SubscriptionOfferDetails o : offers) {
            if (BASE_PLAN_MONTHLY.equals(o.getBasePlanId())) {
                if (o.getOfferId() == null) return o;
                if (anyMonthly == null) anyMonthly = o;
            }
        }
        return anyMonthly != null ? anyMonthly : offers.get(0);
    }

    // Picks the best purchase offer for base plan "monatlich":
    // 1) Explicit eligible "intro-50-m1" offer,
    // 2) Any eligible discounted introductory offer on "monatlich" (first phase cheaper than recurring phase),
    // 3) Fallback to plain base plan (offerId == null) if user is not eligible for intro.
    private static ProductDetails.SubscriptionOfferDetails pickMonthlyOffer(ProductDetails details) {
        List<ProductDetails.SubscriptionOfferDetails> offers = details.getSubscriptionOfferDetails();
        if (offers == null || offers.isEmpty()) return null;
        ProductDetails.SubscriptionOfferDetails discountedIntro = null;
        ProductDetails.SubscriptionOfferDetails plainBase = null;
        ProductDetails.SubscriptionOfferDetails anyMonthly = null;
        for (ProductDetails.SubscriptionOfferDetails o : offers) {
            if (!BASE_PLAN_MONTHLY.equals(o.getBasePlanId())) continue;
            if (anyMonthly == null) anyMonthly = o;
            if (INTRO_OFFER_ID.equals(o.getOfferId())) {
                return o;
            }
            if (discountedIntro == null && o.getPricingPhases() != null) {
                List<ProductDetails.PricingPhase> phases = o.getPricingPhases().getPricingPhaseList();
                if (phases != null && phases.size() > 1) {
                    ProductDetails.PricingPhase first = phases.get(0);
                    ProductDetails.PricingPhase last = phases.get(phases.size() - 1);
                    if (first.getPriceAmountMicros() < last.getPriceAmountMicros()) {
                        discountedIntro = o;
                    }
                }
            }
            if (o.getOfferId() == null && plainBase == null) {
                plainBase = o;
            }
        }
        if (discountedIntro != null) return discountedIntro;
        if (plainBase != null) return plainBase;
        return anyMonthly != null ? anyMonthly : offers.get(0);
    }

    private static void collectSubPrices(List<ProductDetails> detailsList, JSONObject prices, JSONObject offers) {
        if (detailsList == null) return;
        for (ProductDetails d : detailsList) {
            ProductDetails.SubscriptionOfferDetails base = pickBaseMonthlyOffer(d);
            if (base == null || base.getPricingPhases() == null) continue;
            List<ProductDetails.PricingPhase> basePhases = base.getPricingPhases().getPricingPhaseList();
            if (basePhases == null || basePhases.isEmpty()) continue;
            ProductDetails.PricingPhase regular = basePhases.get(basePhases.size() - 1);
            String fp = regular.getFormattedPrice();
            if (fp != null && !fp.isEmpty()) {
                try { prices.put(d.getProductId(), fp); } catch (Exception ignored) {}
            }
            // Check for any eligible introductory offer (e.g. 50% off first month)
            String introPrice = null;
            List<ProductDetails.SubscriptionOfferDetails> allOffers = d.getSubscriptionOfferDetails();
            if (allOffers != null) {
                for (ProductDetails.SubscriptionOfferDetails o : allOffers) {
                    if (o.getPricingPhases() == null) continue;
                    List<ProductDetails.PricingPhase> phases = o.getPricingPhases().getPricingPhaseList();
                    if (phases != null && phases.size() > 1) {
                        ProductDetails.PricingPhase first = phases.get(0);
                        ProductDetails.PricingPhase last = phases.get(phases.size() - 1);
                        if (first.getPriceAmountMicros() < last.getPriceAmountMicros()
                                && first.getFormattedPrice() != null && !first.getFormattedPrice().isEmpty()) {
                            introPrice = first.getFormattedPrice();
                            break;
                        }
                    }
                }
            }
            if (fp != null && !fp.isEmpty()) {
                try {
                    JSONObject info = new JSONObject();
                    info.put("regularPrice", fp);
                    if (introPrice != null) info.put("introPrice", introPrice);
                    offers.put(d.getProductId(), info);
                } catch (Exception ignored) {}
            }
        }
    }

    private void queryProductPrices() {
        if (billingClient == null || !billingClient.isReady()) return;
        // Batch into <= 18 SKUs per query to stay safely within Play Billing's 20-SKU limit.
        List<QueryProductDetailsParams.Product> newSubs = new ArrayList<>();
        String[] newIds = {
            "sub_single_k1", "sub_single_k2", "sub_single_k3", "sub_single_k4",
            "sub_family_2_low", "sub_family_3_low", "sub_family_4_low", "sub_family_5_low",
            "sub_family_2_high", "sub_family_3_high", "sub_family_4_high", "sub_family_5_high"
        };
        for (String id : newIds) {
            newSubs.add(QueryProductDetailsParams.Product.newBuilder()
                .setProductId(id).setProductType(BillingClient.ProductType.SUBS).build());
        }
        List<QueryProductDetailsParams.Product> legacySubs = new ArrayList<>();
        String[] legacyIds = {
            "sub_klasse_1", "sub_klasse_2", "sub_klasse_3", "sub_klasse_4",
            "sub_familie_2", "sub_familie_3", "sub_familie_4", "sub_familie_5", "sub_familie_6plus"
        };
        for (String id : legacyIds) {
            legacySubs.add(QueryProductDetailsParams.Product.newBuilder()
                .setProductId(id).setProductType(BillingClient.ProductType.SUBS).build());
        }
        final JSONObject prices = new JSONObject();
        final JSONObject offers = new JSONObject();

        QueryProductDetailsParams p1 = QueryProductDetailsParams.newBuilder().setProductList(newSubs).build();
        billingClient.queryProductDetailsAsync(p1, (result, qr) -> {
            if (result.getResponseCode() == BillingClient.BillingResponseCode.OK && qr != null) {
                collectSubPrices(qr.getProductDetailsList(), prices, offers);
            }
            QueryProductDetailsParams p2 = QueryProductDetailsParams.newBuilder().setProductList(legacySubs).build();
            billingClient.queryProductDetailsAsync(p2, (rLeg, qrLeg) -> {
                if (rLeg.getResponseCode() == BillingClient.BillingResponseCode.OK && qrLeg != null) {
                    collectSubPrices(qrLeg.getProductDetailsList(), prices, offers);
                }
                List<QueryProductDetailsParams.Product> inapps = new ArrayList<>();
                for (String id : INAPP_MAP.keySet()) {
                    inapps.add(QueryProductDetailsParams.Product.newBuilder()
                        .setProductId(id).setProductType(BillingClient.ProductType.INAPP).build());
                }
                QueryProductDetailsParams inappParams = QueryProductDetailsParams.newBuilder().setProductList(inapps).build();
                billingClient.queryProductDetailsAsync(inappParams, (r2, qr2) -> {
                    if (r2.getResponseCode() == BillingClient.BillingResponseCode.OK && qr2 != null) {
                        for (ProductDetails d : qr2.getProductDetailsList()) {
                            ProductDetails.OneTimePurchaseOfferDetails ot = d.getOneTimePurchaseOfferDetails();
                            if (ot == null && d.getOneTimePurchaseOfferDetailsList() != null
                                && !d.getOneTimePurchaseOfferDetailsList().isEmpty()) {
                                ot = d.getOneTimePurchaseOfferDetailsList().get(0);
                            }
                            if (ot != null && ot.getFormattedPrice() != null && !ot.getFormattedPrice().isEmpty()) {
                                try { prices.put(d.getProductId(), ot.getFormattedPrice()); } catch (Exception ignored) {}
                            }
                        }
                    }
                    if (prices.length() > 0) pushPricesToWeb(prices.toString(), offers.toString());
                });
            });
        });
    }

    private void pushPricesToWeb(String pricesJson, String offersJson) {
        String js = "if(window.LernSchatzBillingUI){"
            + "if(window.LernSchatzBillingUI.setOfferDetailsFromPlay)window.LernSchatzBillingUI.setOfferDetailsFromPlay(" + offersJson + ");"
            + "if(window.LernSchatzBillingUI.setPricesFromPlay)window.LernSchatzBillingUI.setPricesFromPlay(" + pricesJson + ");"
            + "}";
        runOnUiThread(() -> {
            if (getBridge() != null && getBridge().getWebView() != null) {
                getBridge().getWebView().evaluateJavascript(js, null);
            }
        });
    }

    @Override
    public void onPurchasesUpdated(@NonNull BillingResult result, @Nullable List<Purchase> purchases) {
        int code = result.getResponseCode();
        if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            // already owned: re-query Play so the entitlement is restored
            queryActivePurchases();
            return;
        }
        if (code != BillingClient.BillingResponseCode.OK && code != BillingClient.BillingResponseCode.USER_CANCELED) {
            notifyPurchaseUnavailable();
            return;
        }
        if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
            boolean hasPurchased = false;
            boolean hasPending = false;
            for (Purchase p : purchases) {
                int state = p.getPurchaseState();
                if (state == Purchase.PurchaseState.PURCHASED) {
                    acknowledgeIfNeeded(p);
                    rememberActiveSubscription(p, null);
                    hasPurchased = true;
                } else if (state == Purchase.PurchaseState.PENDING) {
                    hasPending = true;
                }
            }
            if (hasPending) {
                notifyPurchasePending();
            }
            if (hasPurchased) {
                queryActivePurchases();
            }
        }
    }

    private void notifyPurchaseUnavailable() {
        runOnUiThread(() -> {
            if (isFinishing() || isDestroyed()) return;
            Toast.makeText(MainActivity.this, "Kauf derzeit nicht möglich. Bitte später erneut versuchen.", Toast.LENGTH_LONG).show();
        });
    }

    private void notifyPurchasePending() {
        runOnUiThread(() -> {
            if (isFinishing() || isDestroyed()) return;
            Toast.makeText(MainActivity.this, "Kauf ausstehend. Freischaltung erfolgt automatisch nach Zahlung.", Toast.LENGTH_LONG).show();
        });
    }

    private void pushEntitlementsToWeb(List<Integer> subs, List<Integer> owned, List<String> subSkus) {
        String skusJson = new JSONArray(subSkus != null ? subSkus : Collections.emptyList()).toString();
        String js = "if(window.LernSchatzBillingUI){"
            + "if(window.LernSchatzBillingUI.setActiveSubSkusFromPlay)window.LernSchatzBillingUI.setActiveSubSkusFromPlay(" + skusJson + ");"
            + "if(window.LernSchatzBillingUI.setEntitlementsFromPlay)window.LernSchatzBillingUI.setEntitlementsFromPlay("
            + subs.toString() + ", " + owned.toString() + ", " + skusJson + ");}";
        runOnUiThread(() -> {
            if (getBridge() != null && getBridge().getWebView() != null) {
                WebView wv = getBridge().getWebView();
                wv.evaluateJavascript(js, null);
            }
        });
    }


    private static boolean isKnownSubscriptionSku(String sku) {
        return sku != null && (SUB_MAP.containsKey(sku) || FAMILY_SUBS.contains(sku));
    }

    private void rememberActiveSubscription(Purchase purchase, List<String[]> sink) {
        if (purchase == null || purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
        String token = purchase.getPurchaseToken();
        if (token == null || token.isEmpty()) return;
        for (String sku : purchase.getProducts()) {
            if (!isKnownSubscriptionSku(sku)) continue;
            if (sink != null) {
                sink.add(new String[] { token, sku });
            } else {
                activeSubPurchaseToken = token;
                activeSubProductId = sku;
            }
            return;
        }
    }

    private void publishActiveSubscriptions(List<String[]> found) {
        String[][] snapshot = found.toArray(new String[found.size()][]);
        activeSubPurchases = snapshot;
        if (snapshot.length == 0) {
            activeSubPurchaseToken = null;
            activeSubProductId = null;
            return;
        }
        activeSubPurchaseToken = snapshot[0][0];
        activeSubProductId = snapshot[0][1];
    }

    private static int skuPriceRank(String sku) {
        if (sku == null) return 0;
        switch (sku) {
            case "sub_single_k1": case "sub_klasse_1": return 899;
            case "sub_single_k2": case "sub_klasse_2": return 1099;
            case "sub_single_k3": case "sub_klasse_3": return 1299;
            case "sub_single_k4": case "sub_klasse_4": return 1499;
            case "sub_family_2_low": return 1500;
            case "sub_family_3_low": return 1999;
            case "sub_family_2_high": case "sub_familie_2": return 2000;
            case "sub_family_4_low": return 2499;
            case "sub_family_3_high": case "sub_familie_3": return 2500;
            case "sub_family_5_low": return 2999;
            case "sub_family_4_high": case "sub_familie_4": return 3000;
            case "sub_family_5_high": case "sub_familie_5": return 3500;
            case "sub_familie_6plus": return 4000;
            default: return 0;
        }
    }

    private String[] replacementInfoFor(String productId) {
        if (productId == null) return null;
        String[][] entries = activeSubPurchases;
        if (entries != null) {
            for (String[] entry : entries) {
                if (entry == null || entry.length < 2 || entry[0] == null || entry[0].isEmpty()) continue;
                if (!productId.equals(entry[1])) return new String[] { entry[0], entry[1] };
            }
        }
        String token = activeSubPurchaseToken;
        String sku = activeSubProductId;
        if (token != null && sku != null && !productId.equals(sku)) return new String[] { token, sku };
        return null;
    }

    private String replacementTokenFor(String productId) {
        String[] info = replacementInfoFor(productId);
        return info != null ? info[0] : null;
    }

    private void startPurchase(final String productId, final String type, final int attempt) {
            if (billingClient == null || productId == null) {
                notifyPurchaseUnavailable();
                return;
            }
            if (!billingClient.isReady()) {
                synchronized (MainActivity.this) {
                    pendingPurchaseId = productId;
                    pendingPurchaseType = type;
                }
                billingHandler.post(() -> connectAndQuery());
                return;
            }
            String productType = "sub".equals(type)
                ? BillingClient.ProductType.SUBS
                : BillingClient.ProductType.INAPP;

            QueryProductDetailsParams.Product product = QueryProductDetailsParams.Product.newBuilder()
                .setProductId(productId)
                .setProductType(productType)
                .build();

            QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(product))
                .build();

            billingClient.queryProductDetailsAsync(params, (BillingResult result, QueryProductDetailsResult queryResult) -> {
                List<ProductDetails> detailsList = queryResult != null ? queryResult.getProductDetailsList() : null;
                if (result.getResponseCode() != BillingClient.BillingResponseCode.OK
                    || detailsList == null || detailsList.isEmpty()) {
                    if (attempt < 1 && isDisconnectedCode(result.getResponseCode())) {
                        // disconnected: retry once shortly (Billing 8 reconnects automatically)
                        billingHandler.postDelayed(() -> startPurchase(productId, type, attempt + 1), 1500L);
                        return;
                    }
                    notifyPurchaseUnavailable();
                    return;
                }

                ProductDetails details = detailsList.get(0);
                BillingFlowParams.ProductDetailsParams.Builder prodBuilder =
                    BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(details);

                String selectedOfferId = "none";
                String offerTokenPrefix = "none";
                String availableOfferIds = "none";
                if (BillingClient.ProductType.SUBS.equals(productType)) {
                    List<ProductDetails.SubscriptionOfferDetails> allOffers = details.getSubscriptionOfferDetails();
                    if (allOffers != null && !allOffers.isEmpty()) {
                        StringBuilder sbIds = new StringBuilder();
                        for (int oi = 0; oi < allOffers.size(); oi++) {
                            if (oi > 0) sbIds.append(",");
                            String oid = allOffers.get(oi).getOfferId();
                            sbIds.append(oid != null ? oid : "base");
                        }
                        availableOfferIds = sbIds.toString();
                    }
                    ProductDetails.SubscriptionOfferDetails offer = pickMonthlyOffer(details);
                    if (offer == null) {
                        notifyPurchaseUnavailable();
                        return;
                    }
                    String tok = offer.getOfferToken();
                    selectedOfferId = offer.getOfferId() != null ? offer.getOfferId() : "base";
                    offerTokenPrefix = (tok != null && tok.length() > 16) ? tok.substring(0, 16) : String.valueOf(tok);
                    prodBuilder.setOfferToken(tok);
                }

                BillingFlowParams.Builder flowBuilder = BillingFlowParams.newBuilder()
                    .setProductDetailsParamsList(Collections.singletonList(prodBuilder.build()));

                if (BillingClient.ProductType.SUBS.equals(productType)) {
                    String[] repInfo = replacementInfoFor(productId);
                    if (repInfo != null && repInfo[0] != null) {
                        int oldRank = skuPriceRank(repInfo[1]);
                        int newRank = skuPriceRank(productId);
                        int mode = (oldRank > 0 && newRank > 0 && newRank < oldRank)
                            ? BillingFlowParams.SubscriptionUpdateParams.ReplacementMode.DEFERRED
                            : BillingFlowParams.SubscriptionUpdateParams.ReplacementMode.WITH_TIME_PRORATION;
                        Log.i(BILLING_TAG, "Subscription replacement: " + repInfo[1] + " -> " + productId
                            + " mode=" + (mode == BillingFlowParams.SubscriptionUpdateParams.ReplacementMode.DEFERRED ? "DEFERRED" : "WITH_TIME_PRORATION"));
                        flowBuilder.setSubscriptionUpdateParams(
                            BillingFlowParams.SubscriptionUpdateParams.newBuilder()
                                .setOldPurchaseToken(repInfo[0])
                                .setSubscriptionReplacementMode(mode)
                                .build());
                    }
                }

                Log.i(BILLING_TAG, "launchBillingFlow productId=" + productId
                    + " selectedOfferId=" + selectedOfferId
                    + " availableOfferIds=[" + availableOfferIds + "]"
                    + " offerTokenPrefix=" + offerTokenPrefix);
                BillingFlowParams flowParams = flowBuilder.build();

                runOnUiThread(() -> {
                    if (isFinishing() || isDestroyed()) return;
                    try {
                        BillingResult launch = billingClient.launchBillingFlow(MainActivity.this, flowParams);
                        int launchCode = launch.getResponseCode();
                        if (launchCode == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
                            queryActivePurchases();
                        } else if (launchCode != BillingClient.BillingResponseCode.OK
                            && launchCode != BillingClient.BillingResponseCode.USER_CANCELED) {
                            notifyPurchaseUnavailable();
                        }
                    } catch (Exception e) {
                        notifyPurchaseUnavailable();
                    }
                });
            });
        }

    public class BillingBridge {
        @JavascriptInterface
        public void openExternalUrl(final String url) {
            if (url == null) return;
            final String trimmed = url.trim();
            if (!trimmed.startsWith("https://")) return;
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(trimmed));
                    intent.addCategory(Intent.CATEGORY_BROWSABLE);
                    startActivity(intent);
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "Link konnte nicht geöffnet werden.", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void savePdf(final String fileName, final String title, final String subtitle, final String tasksJson) {
            runOnUiThread(() -> {
                String safeName = (fileName == null ? "" : fileName).replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_").trim();
                if (safeName.isEmpty()) safeName = "LernSchatz.pdf";
                if (!safeName.toLowerCase().endsWith(".pdf")) safeName = safeName + ".pdf";

                List<String> tasks = new ArrayList<>();
                if (tasksJson != null && !tasksJson.isEmpty()) {
                    try {
                        JSONArray arr = new JSONArray(tasksJson);
                        for (int i = 0; i < arr.length(); i++) {
                            tasks.add(arr.optString(i, ""));
                        }
                    } catch (Exception e) {
                        for (String line : tasksJson.split("\\r?\\n")) {
                            if (!line.trim().isEmpty()) tasks.add(line.trim());
                        }
                    }
                }

                PdfDocument doc = buildWorksheetPdf(
                    title != null ? title : "LernSchatz Arbeitsblatt",
                    subtitle != null ? subtitle : "",
                    tasks
                );
                try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        ContentValues values = new ContentValues();
                        values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                        values.put(MediaStore.Downloads.MIME_TYPE, "application/pdf");
                        values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/LernSchatz");

                        Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                        if (uri != null) {
                            try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                                if (os == null) throw new IOException("OutputStream null");
                                doc.writeTo(os);
                            }
                            Toast.makeText(MainActivity.this, "PDF gespeichert in Downloads/LernSchatz/" + safeName, Toast.LENGTH_SHORT).show();
                            try {
                                Intent viewIntent = new Intent(Intent.ACTION_VIEW);
                                viewIntent.setDataAndType(uri, "application/pdf");
                                viewIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                                startActivity(viewIntent);
                            } catch (Exception ignored) {
                                // No PDF viewer available; file is saved in Downloads/LernSchatz
                            }
                            return;
                        }
                    }
                    savePdfLegacy(safeName, doc);
                } catch (Exception e) {
                    try {
                        savePdfLegacy(safeName, doc);
                    } catch (Exception e2) {
                        Toast.makeText(MainActivity.this, "PDF speichern fehlgeschlagen: " + e2.getMessage(), Toast.LENGTH_LONG).show();
                    }
                } finally {
                    doc.close();
                }
            });
        }

        private PdfDocument buildWorksheetPdf(String title, String subtitle, List<String> tasks) {
            final int pageW = 595; // A4 width in pt
            final int pageH = 842; // A4 height in pt
            final int marginX = 42;
            final int maxTextW = pageW - marginX * 2;

            PdfDocument doc = new PdfDocument();

            Paint hdrBg = new Paint();
            hdrBg.setColor(Color.parseColor("#0f766e"));
            hdrBg.setStyle(Paint.Style.FILL);

            Paint brandPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            brandPaint.setColor(Color.WHITE);
            brandPaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.BOLD));
            brandPaint.setTextSize(15f);

            Paint titlePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            titlePaint.setColor(Color.WHITE);
            titlePaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.NORMAL));
            titlePaint.setTextSize(11.5f);

            Paint metaPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            metaPaint.setColor(Color.parseColor("#334155"));
            metaPaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.NORMAL));
            metaPaint.setTextSize(10.5f);

            Paint taskPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            taskPaint.setColor(Color.parseColor("#0f172a"));
            taskPaint.setTypeface(Typeface.create(Typeface.SANS_SERIF, Typeface.NORMAL));
            taskPaint.setTextSize(11f);

            Paint linePaint = new Paint();
            linePaint.setColor(Color.parseColor("#cbd5e1"));
            linePaint.setStrokeWidth(0.8f);

            Paint footerPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            footerPaint.setColor(Color.parseColor("#64748b"));
            footerPaint.setTextSize(9f);

            int pageNum = 1;
            PdfDocument.PageInfo pageInfo = new PdfDocument.PageInfo.Builder(pageW, pageH, pageNum).create();
            PdfDocument.Page page = doc.startPage(pageInfo);
            Canvas canvas = page.getCanvas();

            // Header banner on page 1
            canvas.drawRect(0, 0, pageW, 68, hdrBg);
            String headerBrand = subtitle.isEmpty() ? "LernSchatz" : ("LernSchatz  •  " + subtitle);
            canvas.drawText(headerBrand, marginX, 28, brandPaint);
            List<String> titleLines = wrapText(title, titlePaint, maxTextW);
            canvas.drawText(titleLines.isEmpty() ? "" : titleLines.get(0), marginX, 49, titlePaint);

            float y = 94;
            canvas.drawText("Name: ______________________________     Datum: ________________", marginX, y, metaPaint);
            y += 26;

            for (int i = 0; i < tasks.size(); i++) {
                String itemText = (i + 1) + ". " + tasks.get(i).replace("\r\n", "\n").replace("\r", "\n");
                List<String> wrapped = wrapText(itemText, taskPaint, maxTextW);
                boolean shapes = itemText.contains("[[");
                float lineH = shapes ? 24f : 15f;
                float neededH = wrapped.size() * lineH + 22f;

                if (y + neededH > pageH - 48) {
                    canvas.drawText("LernSchatz • Seite " + pageNum, marginX, pageH - 22, footerPaint);
                    doc.finishPage(page);
                    pageNum++;
                    pageInfo = new PdfDocument.PageInfo.Builder(pageW, pageH, pageNum).create();
                    page = doc.startPage(pageInfo);
                    canvas = page.getCanvas();
                    canvas.drawRect(0, 0, pageW, 34, hdrBg);
                    canvas.drawText(title, marginX, 22, titlePaint);
                    y = 56;
                }

                for (String ln : wrapped) {
                    if (shapes && ln.contains("[[")) drawShapeLine(canvas, ln, marginX, y, taskPaint);
                    else canvas.drawText(ln, marginX, y, taskPaint);
                    y += lineH;
                }
                y += 4f;
                canvas.drawLine(marginX, y, pageW - marginX, y, linePaint);
                y += 16f;
            }

            canvas.drawText("LernSchatz • Seite " + pageNum, marginX, pageH - 22, footerPaint);
            doc.finishPage(page);
            return doc;
        }

        private void drawShapeLine(Canvas canvas, String ln, float x, float y, Paint paint) {
            float cx = x;
            int i = 0;
            while (i < ln.length()) {
                int start = ln.indexOf("[[", i);
                if (start < 0) {
                    canvas.drawText(ln.substring(i), cx, y, paint);
                    return;
                }
                if (start > i) {
                    String pre = ln.substring(i, start);
                    canvas.drawText(pre, cx, y, paint);
                    cx += paint.measureText(pre);
                }
                int end = ln.indexOf("]]", start);
                if (end < 0) {
                    canvas.drawText(ln.substring(start), cx, y, paint);
                    return;
                }
                String kind = ln.substring(start + 2, end).trim().toLowerCase();
                float size = 16f;
                if (kind.equals("kreis") || kind.equals("dreieck") || kind.equals("quadrat") || kind.equals("rechteck")) {
                    float w = drawShape(canvas, kind, cx + 1f, y - 13f, size);
                    cx += w + 5f;
                } else {
                    String raw = ln.substring(start, end + 2);
                    canvas.drawText(raw, cx, y, paint);
                    cx += paint.measureText(raw);
                }
                i = end + 2;
            }
        }

        private float drawShape(Canvas canvas, String kind, float x, float top, float size) {
            Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
            fill.setStyle(Paint.Style.FILL);
            Paint stroke = new Paint(Paint.ANTI_ALIAS_FLAG);
            stroke.setStyle(Paint.Style.STROKE);
            stroke.setStrokeWidth(1.4f);
            stroke.setStrokeJoin(Paint.Join.ROUND);
            if (kind.equals("kreis")) {
                fill.setColor(Color.parseColor("#3b82f6"));
                stroke.setColor(Color.parseColor("#1d4ed8"));
                canvas.drawCircle(x + size / 2f, top + size / 2f, size / 2f - 1f, fill);
                canvas.drawCircle(x + size / 2f, top + size / 2f, size / 2f - 1f, stroke);
                return size;
            }
            if (kind.equals("dreieck")) {
                fill.setColor(Color.parseColor("#f97316"));
                stroke.setColor(Color.parseColor("#c2410c"));
                android.graphics.Path pth = new android.graphics.Path();
                pth.moveTo(x + size / 2f, top + 1f);
                pth.lineTo(x + size - 1f, top + size - 1f);
                pth.lineTo(x + 1f, top + size - 1f);
                pth.close();
                canvas.drawPath(pth, fill);
                canvas.drawPath(pth, stroke);
                return size;
            }
            if (kind.equals("quadrat")) {
                fill.setColor(Color.parseColor("#22c55e"));
                stroke.setColor(Color.parseColor("#15803d"));
                canvas.drawRect(x + 1f, top + 1f, x + size - 1f, top + size - 1f, fill);
                canvas.drawRect(x + 1f, top + 1f, x + size - 1f, top + size - 1f, stroke);
                return size;
            }
            float w = size * 1.5f;
            fill.setColor(Color.parseColor("#a855f7"));
            stroke.setColor(Color.parseColor("#7e22ce"));
            canvas.drawRect(x + 1f, top + size * 0.25f, x + w - 1f, top + size * 0.8f, fill);
            canvas.drawRect(x + 1f, top + size * 0.25f, x + w - 1f, top + size * 0.8f, stroke);
            return w;
        }

        private List<String> wrapText(String text, Paint paint, float maxWidth) {
            List<String> out = new ArrayList<>();
            if (text == null) return out;
            for (String para : text.split("\n")) {
                String[] words = para.split(" ");
                StringBuilder cur = new StringBuilder();
                for (String w : words) {
                    String candidate = cur.length() == 0 ? w : (cur + " " + w);
                    if (paint.measureText(candidate) <= maxWidth) {
                        cur.setLength(0);
                        cur.append(candidate);
                    } else {
                        if (cur.length() > 0) {
                            out.add(cur.toString());
                            cur.setLength(0);
                        }
                        cur.append(w);
                    }
                }
                if (cur.length() > 0) out.add(cur.toString());
            }
            return out;
        }

        private void savePdfLegacy(String safeName, PdfDocument doc) throws IOException {
            File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            if (dir == null) dir = new File(getFilesDir(), "downloads");
            if (!dir.exists() && !dir.mkdirs()) throw new IOException("Ordner konnte nicht erstellt werden");
            File file = new File(dir, safeName);
            try (FileOutputStream fos = new FileOutputStream(file)) {
                doc.writeTo(fos);
            }
            Toast.makeText(MainActivity.this, "PDF gespeichert: " + safeName, Toast.LENGTH_SHORT).show();
            try {
                Uri uri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", file);
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType("application/pdf");
                send.putExtra(Intent.EXTRA_STREAM, uri);
                send.putExtra(Intent.EXTRA_SUBJECT, safeName);
                send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(send, safeName));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void saveText(final String fileName, final String content) {
            runOnUiThread(() -> {
                String safeName = (fileName == null ? "" : fileName).replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_").trim();
                if (safeName.isEmpty()) safeName = "LernSchatz.txt";
                final String text = content == null ? "" : content;
                try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        ContentValues values = new ContentValues();
                        values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                        values.put(MediaStore.Downloads.MIME_TYPE, "text/plain");
                        values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/LernSchatz");

                        Uri uri = getContentResolver().insert(
                            MediaStore.Downloads.EXTERNAL_CONTENT_URI, values
                        );
                        if (uri != null) {
                            try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                                os.write(text.getBytes(StandardCharsets.UTF_8));
                            }
                            Toast.makeText(MainActivity.this, "Gespeichert in Downloads/LernSchatz/" + safeName, Toast.LENGTH_SHORT).show();
                            return;
                        }
                    }
                    saveTextLegacy(safeName, text);
                } catch (Exception e) {
                    try {
                        saveTextLegacy(safeName, text);
                    } catch (Exception e2) {
                        Toast.makeText(MainActivity.this, "Speichern fehlgeschlagen: " + e2.getMessage(), Toast.LENGTH_LONG).show();
                    }
                }
            });
        }

        private void saveTextLegacy(String safeName, String text) throws IOException {
            File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            if (dir == null) dir = new File(getFilesDir(), "downloads");
            if (!dir.exists() && !dir.mkdirs()) throw new IOException("Ordner konnte nicht erstellt werden");
            File file = new File(dir, safeName);
            try (FileOutputStream fos = new FileOutputStream(file)) {
                fos.write(text.getBytes(StandardCharsets.UTF_8));
            }
            Toast.makeText(MainActivity.this, "Gespeichert: " + safeName, Toast.LENGTH_SHORT).show();
            try {
                Uri uri = FileProvider.getUriForFile(
                    MainActivity.this, getPackageName() + ".fileprovider", file);
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType("text/plain");
                send.putExtra(Intent.EXTRA_STREAM, uri);
                send.putExtra(Intent.EXTRA_SUBJECT, safeName);
                send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(send, safeName));
            } catch (Exception ignored) {
            }
        }

        /** JSON: status, daysOffline, daysRemaining, isOnline, skus, pending, ... */
        @JavascriptInterface
        public String getOfflineGraceStatus() {
            try {
                if (graceStore == null) graceStore = new OfflineGraceStore(MainActivity.this);
                boolean online = OfflineGraceStore.isValidatedOnline(MainActivity.this);
                return graceStore.evaluate(online).toString();
            } catch (Throwable t) {
                return "{\"status\":\"FREE\",\"unlocked\":false}";
            }
        }

        /** Ask Play again (e.g. parent tapped "Jetzt prüfen"). */
        @JavascriptInterface
        public void recheckOfflineGrace() {
            billingHandler.post(() -> {
                if (destroyed) return;
                if (billingClient != null && billingClient.isReady()) queryActivePurchases();
                else connectAndQuery();
                pushGraceStatusToWeb();
            });
        }

        @JavascriptInterface
        public void purchase(String productId, String type) {
            if (productId == null) {
                notifyPurchaseUnavailable();
                return;
            }
            if (billingClient == null) {
                notifyPurchaseUnavailable();
                return;
            }
            if (!billingClient.isReady()) {
                // not connected yet (startup race / disconnected): queue and (re)connect
                synchronized (MainActivity.this) {
                    pendingPurchaseId = productId;
                    pendingPurchaseType = type;
                }
                reconnectAttempts = 0;
                billingHandler.post(() -> connectAndQuery());
                return;
            }
            startPurchase(productId, type, 0);
        }

    }
}
