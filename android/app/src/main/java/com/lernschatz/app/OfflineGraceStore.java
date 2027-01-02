package com.lernschatz.app;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.os.SystemClock;
import android.provider.Settings;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.List;

import javax.crypto.KeyGenerator;
import javax.crypto.Mac;
import javax.crypto.SecretKey;

/**
 * 7-day offline subscription grace with anti-reboot / anti-clock-rollback protection.
 *
 * The signed state lives in {@code getNoBackupFilesDir()/ls_sub_grace.json} (never backed up or
 * transferred) and is authenticated with an HMAC-SHA256 key held in the Android Keystore.
 * Missing, unreadable, corrupt or tampered state always evaluates to FREE (Demo).
 */
public final class OfflineGraceStore {
    private static final String TAG = "LernSchatzGrace";

    public static final long OFFLINE_GRACE_MS = 7L * 24L * 60L * 60L * 1000L;
    public static final long DEBUG_GRACE_MS = 2L * 60L * 1000L;
    public static final long WARNING_START_MS = 4L * 24L * 60L * 60L * 1000L;
    public static final long NTP_TOLERANCE_MS = 15L * 60L * 1000L;

    /** License-testing only. MUST stay false in release builds. */
    public static final boolean USE_DEBUG_GRACE = false;
    private static final long DEBUG_WARNING_START_MS = 60L * 1000L;

    public static final String STATUS_FREE = "FREE";
    public static final String STATUS_ACTIVE = "ACTIVE";
    public static final String STATUS_GRACE_WARNING = "GRACE_WARNING";
    public static final String STATUS_EXPIRED_OFFLINE = "EXPIRED_OFFLINE";
    public static final String STATUS_CLOCK_TAMPERED = "CLOCK_TAMPERED";

    private static final String FILE_NAME = "ls_sub_grace.json";
    private static final String KEY_ALIAS = "lernschatz_grace_hmac_v1";
    private static final String ANDROID_KEYSTORE = "AndroidKeyStore";

    private final Context context;
    private final File file;

    public OfflineGraceStore(Context context) {
        this.context = context.getApplicationContext();
        this.file = new File(this.context.getNoBackupFilesDir(), FILE_NAME);
    }

    public static long graceMs() {
        return USE_DEBUG_GRACE ? DEBUG_GRACE_MS : OFFLINE_GRACE_MS;
    }

    public static long warningStartMs() {
        return USE_DEBUG_GRACE ? DEBUG_WARNING_START_MS : WARNING_START_MS;
    }

    // ------------------------------------------------------------------ network

    /** True only when the active network has internet AND Android validated real connectivity. */
    public static boolean isValidatedOnline(Context ctx) {
        try {
            ConnectivityManager cm = (ConnectivityManager) ctx.getApplicationContext()
                .getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network active = cm.getActiveNetwork();
            if (active == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(active);
            if (caps == null) return false;
            return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
        } catch (Throwable t) {
            return false;
        }
    }

    private int getBootCountSafe() {
        try {
            return Settings.Global.getInt(context.getContentResolver(), Settings.Global.BOOT_COUNT, -1);
        } catch (Throwable t) {
            return -1;
        }
    }

    // ------------------------------------------------------------------ state changes

    /**
     * Call ONLY after a live, validated-online Play Billing answer with OK and at least one
     * PURCHASED subscription. Restarts the 7-day window and clears any clock-tamper state.
     */
    public synchronized void recordOnlineVerified(List<String> skus, String plan) {
        try {
            JSONObject p = load();
            if (p == null) p = new JSONObject();
            long utcNow = System.currentTimeMillis();
            JSONArray arr = new JSONArray();
            if (skus != null) for (String s : skus) if (s != null && !s.isEmpty()) arr.put(s);
            p.put("active", arr.length() > 0);
            p.put("skus", arr);
            p.put("plan", plan != null ? plan : (arr.length() > 0 ? arr.optString(0, "") : ""));
            p.put("lastVerifiedOnlineUtcMs", utcNow);
            p.put("lastObservedUtcMs", Math.max(p.optLong("lastObservedUtcMs", 0L), utcNow));
            p.put("lastElapsedMs", SystemClock.elapsedRealtime());
            p.put("bootCount", getBootCountSafe());
            p.put("pending", false);
            p.put("clockTampered", false);
            p.put("expiredOffline", false);
            save(p);
        } catch (Throwable t) {
            Log.w(TAG, "recordOnlineVerified failed: " + t);
        }
    }

    /** Online + OK + zero active subscriptions: drop to Demo immediately. */
    public synchronized void revokeToDemo() {
        try {
            JSONObject p = load();
            if (p == null) p = new JSONObject();
            p.put("active", false);
            p.put("skus", new JSONArray());
            p.put("plan", "");
            p.put("pending", false);
            p.put("clockTampered", false);
            p.put("expiredOffline", false);
            save(p);
        } catch (Throwable t) {
            Log.w(TAG, "revokeToDemo failed: " + t);
        }
    }

    /** Remember a PENDING purchase (never grants access by itself). */
    public synchronized void setPending(boolean pending) {
        try {
            JSONObject p = load();
            if (p == null) {
                if (!pending) return;
                p = new JSONObject();
                p.put("active", false);
            }
            p.put("pending", pending);
            save(p);
        } catch (Throwable t) {
            Log.w(TAG, "setPending failed: " + t);
        }
    }

    // ------------------------------------------------------------------ evaluation

    /** Evaluates the grace state and returns a JSON string for the WebView. */
    public synchronized String evaluateJson(boolean isValidatedOnline) {
        return evaluate(isValidatedOnline).toString();
    }

    public synchronized JSONObject evaluate(boolean isValidatedOnline) {
        JSONObject out = new JSONObject();
        try {
            JSONObject p = load();
            boolean pending = p != null && p.optBoolean("pending", false);
            if (p == null || !p.optBoolean("active", false)) {
                return fill(out, STATUS_FREE, 0L, isValidatedOnline, new JSONArray(), pending, "");
            }

            final long utcNow = System.currentTimeMillis();
            final long elapsedNow = SystemClock.elapsedRealtime();
            final int currentBoot = getBootCountSafe();
            final long lastVerified = p.optLong("lastVerifiedOnlineUtcMs", 0L);
            final long lastObserved = p.optLong("lastObservedUtcMs", lastVerified);
            final long lastElapsed = p.optLong("lastElapsedMs", 0L);
            final int bootCount = p.optInt("bootCount", -1);
            final JSONArray skus = p.optJSONArray("skus") != null ? p.optJSONArray("skus") : new JSONArray();
            final String plan = p.optString("plan", "");

            // Sticky states: once expired offline or clock-tampered, only a live online verification
            // (recordOnlineVerified) or an online revocation can change it.
            if (p.optBoolean("clockTampered", false)) {
                return fill(out, STATUS_CLOCK_TAMPERED, Math.max(0L, utcNow - lastVerified), isValidatedOnline, skus, pending, plan);
            }

            // Clock rollback: wall clock is more than 15 min behind the highest time ever observed.
            if (utcNow < lastObserved - NTP_TOLERANCE_MS) {
                p.put("clockTampered", true);
                save(p);
                return fill(out, STATUS_CLOCK_TAMPERED, Math.max(0L, lastObserved - lastVerified), isValidatedOnline, skus, pending, plan);
            }

            long offlineElapsedMs;
            boolean sameBoot = currentBoot >= 0 && bootCount >= 0 && currentBoot == bootCount && elapsedNow >= lastElapsed;
            if (sameBoot) {
                long elapsedDelta = elapsedNow - lastElapsed;
                long utcDelta = Math.max(0L, utcNow - lastVerified);
                offlineElapsedMs = Math.max(elapsedDelta, utcDelta);
            } else {
                // After reboot (elapsedRealtime restarted) never block on a negative elapsed delta.
                offlineElapsedMs = Math.max(0L, utcNow - lastVerified);
            }

            boolean dirty = false;
            if (utcNow > lastObserved) {
                p.put("lastObservedUtcMs", utcNow);
                dirty = true;
            }
            if (sameBoot) {
                // Keep the monotonic elapsed anchor from the online verification, but move it forward
                // if the wall clock shows more time passed (clock set forward) so a later rollback
                // within the same boot cannot shrink the measured offline time.
                long utcDelta = Math.max(0L, utcNow - lastVerified);
                long elapsedDelta = elapsedNow - lastElapsed;
                if (utcDelta > elapsedDelta) {
                    p.put("lastElapsedMs", elapsedNow - utcDelta);
                    dirty = true;
                }
            } else {
                // New boot: anchor elapsedRealtime for this boot.
                p.put("lastElapsedMs", elapsedNow);
                p.put("bootCount", currentBoot);
                dirty = true;
            }

            String status;
            if (p.optBoolean("expiredOffline", false) || offlineElapsedMs > graceMs()) {
                status = STATUS_EXPIRED_OFFLINE;
                if (!p.optBoolean("expiredOffline", false)) {
                    p.put("expiredOffline", true);
                    dirty = true;
                }
            } else if (!isValidatedOnline && offlineElapsedMs >= warningStartMs()) {
                status = STATUS_GRACE_WARNING;
            } else {
                status = STATUS_ACTIVE;
            }
            if (dirty) save(p);
            return fill(out, status, offlineElapsedMs, isValidatedOnline, skus, pending, plan);
        } catch (Throwable t) {
            Log.w(TAG, "evaluate failed, falling back to Demo: " + t);
            return fill(out, STATUS_FREE, 0L, isValidatedOnline, new JSONArray(), false, "");
        }
    }

    private JSONObject fill(JSONObject out, String status, long offlineMs, boolean online, JSONArray skus, boolean pending, String plan) {
        try {
            long day = USE_DEBUG_GRACE ? 60L * 1000L : 24L * 60L * 60L * 1000L;
            out.put("status", status);
            out.put("offlineElapsedMs", offlineMs);
            out.put("daysOffline", offlineMs / day);
            out.put("daysRemaining", Math.max(0L, (graceMs() - offlineMs + day - 1) / day));
            out.put("graceMs", graceMs());
            out.put("debugGrace", USE_DEBUG_GRACE);
            out.put("isOnline", online);
            out.put("skus", skus != null ? skus : new JSONArray());
            out.put("plan", plan != null ? plan : "");
            out.put("pending", pending);
            boolean unlocked = STATUS_ACTIVE.equals(status) || STATUS_GRACE_WARNING.equals(status);
            out.put("unlocked", unlocked);
        } catch (Throwable ignored) {}
        return out;
    }

    // ------------------------------------------------------------------ signed storage

    private SecretKey getOrCreateKey() throws Exception {
        KeyStore ks = KeyStore.getInstance(ANDROID_KEYSTORE);
        ks.load(null);
        if (!ks.containsAlias(KEY_ALIAS)) {
            KeyGenerator kg = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_HMAC_SHA256, ANDROID_KEYSTORE);
            kg.init(new KeyGenParameterSpec.Builder(KEY_ALIAS,
                KeyProperties.PURPOSE_SIGN | KeyProperties.PURPOSE_VERIFY).build());
            kg.generateKey();
        }
        return (SecretKey) ks.getKey(KEY_ALIAS, null);
    }

    private byte[] hmac(byte[] data) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(getOrCreateKey());
        return mac.doFinal(data);
    }

    /** Returns the verified payload, or null if missing / corrupt / signature mismatch. */
    private JSONObject load() {
        try {
            if (!file.exists()) return null;
            byte[] raw;
            try (FileInputStream in = new FileInputStream(file)) {
                ByteArrayOutputStream bos = new ByteArrayOutputStream();
                byte[] buf = new byte[4096];
                int n;
                while ((n = in.read(buf)) > 0) bos.write(buf, 0, n);
                raw = bos.toByteArray();
            }
            JSONObject wrapper = new JSONObject(new String(raw, StandardCharsets.UTF_8));
            String payloadB64 = wrapper.optString("payload", "");
            String sigB64 = wrapper.optString("sig", "");
            if (payloadB64.isEmpty() || sigB64.isEmpty()) return null;
            byte[] payload = Base64.decode(payloadB64, Base64.NO_WRAP);
            byte[] sig = Base64.decode(sigB64, Base64.NO_WRAP);
            byte[] expected = hmac(payload);
            if (!MessageDigest.isEqual(expected, sig)) {
                Log.w(TAG, "grace state signature mismatch -> Demo");
                return null;
            }
            return new JSONObject(new String(payload, StandardCharsets.UTF_8));
        } catch (Throwable t) {
            Log.w(TAG, "grace state unreadable -> Demo: " + t);
            return null;
        }
    }

    private void save(JSONObject payload) {
        File tmp = new File(file.getParentFile(), FILE_NAME + ".tmp");
        try {
            byte[] data = payload.toString().getBytes(StandardCharsets.UTF_8);
            JSONObject wrapper = new JSONObject();
            wrapper.put("payload", Base64.encodeToString(data, Base64.NO_WRAP));
            wrapper.put("sig", Base64.encodeToString(hmac(data), Base64.NO_WRAP));
            try (FileOutputStream fos = new FileOutputStream(tmp)) {
                fos.write(wrapper.toString().getBytes(StandardCharsets.UTF_8));
                fos.getFD().sync();
            }
            if (file.exists() && !file.delete()) Log.w(TAG, "could not replace old grace state");
            if (!tmp.renameTo(file)) Log.w(TAG, "could not persist grace state");
        } catch (Throwable t) {
            Log.w(TAG, "save failed: " + t);
            //noinspection ResultOfMethodCallIgnored
            tmp.delete();
        }
    }

    /** Utility for callers that hold a JSONArray of SKUs. */
    public static List<String> toList(JSONArray arr) {
        List<String> out = new ArrayList<>();
        if (arr == null) return out;
        for (int i = 0; i < arr.length(); i++) {
            String s = arr.optString(i, "");
            if (!s.isEmpty()) out.add(s);
        }
        return out;
    }
}
