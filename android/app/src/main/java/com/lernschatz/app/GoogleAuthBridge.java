package com.lernschatz.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.os.CancellationSignal;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.credentials.ClearCredentialStateRequest;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.ClearCredentialException;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import androidx.credentials.exceptions.NoCredentialException;

import com.google.android.libraries.identity.googleid.GetGoogleIdOption;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import com.google.firebase.auth.AuthCredential;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthRecentLoginRequiredException;
import com.google.firebase.auth.FirebaseUser;
import com.google.firebase.auth.GoogleAuthProvider;
import com.google.firebase.firestore.FirebaseFirestore;

import org.json.JSONObject;

import java.util.concurrent.Executor;

/**
 * Firebase Auth + Google Sign-In bridge (Android Credential Manager).
 * Exposed to WebView as window.LernSchatzAuth and window.LernSchatzAuthNative.
 *
 * Keeps full backward compatibility with:
 *   getStatus(), signIn(), signOut(), window.__lsAuthResult(statusJson, event, errorOrNull)
 * And provides Firebase-backed methods:
 *   getCurrentUser(), signInWithGoogle(reqId), signOut(reqId), deleteAccountAndCloudData(reqId)
 *   emitting window.__onAuthEvent(json).
 */
public class GoogleAuthBridge {
    private static final String TAG = "LernSchatzAuth";
    private static final String PREFS = "lernschatz_google_auth";
    private static final String KEY_SIGNED_IN = "signedIn";
    private static final String KEY_UID = "uid";
    private static final String KEY_EMAIL = "email";
    private static final String KEY_NAME = "name";
    private static final String KEY_PHOTO = "photoUrl";
    private static final String PLACEHOLDER = "YOUR_WEB_CLIENT_ID";
    private static final String FALLBACK_WEB_CLIENT_ID =
            "1002536274909-8fuaemc1be40f769sd8ni551ato6vsjl.apps.googleusercontent.com";

    private final MainActivity activity;
    private final SharedPreferences prefs;
    private CloudSyncBridge cloudSyncBridge;
    private volatile boolean busy = false;
    private volatile int generation = 0;
    private volatile boolean clearing = false;
    private volatile boolean destroyed = false;
    private CancellationSignal signInSignal = null;

    public GoogleAuthBridge(MainActivity activity) {
        this.activity = activity;
        this.prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        syncPrefsFromFirebase();
    }

    public void setCloudSyncBridge(CloudSyncBridge bridge) {
        this.cloudSyncBridge = bridge;
    }

    private FirebaseAuth getFirebaseAuth() {
        try {
            return FirebaseAuth.getInstance();
        } catch (Throwable t) {
            logDebug("FirebaseAuth.getInstance failed", t);
            return null;
        }
    }

    private void syncPrefsFromFirebase() {
        try {
            FirebaseAuth auth = getFirebaseAuth();
            FirebaseUser u = auth != null ? auth.getCurrentUser() : null;
            if (u != null) {
                String uid = u.getUid();
                String email = u.getEmail() != null ? u.getEmail() : prefs.getString(KEY_EMAIL, "");
                String name = u.getDisplayName() != null ? u.getDisplayName() : prefs.getString(KEY_NAME, "");
                String photo = u.getPhotoUrl() != null ? u.getPhotoUrl().toString() : prefs.getString(KEY_PHOTO, "");
                prefs.edit()
                    .putBoolean(KEY_SIGNED_IN, true)
                    .putString(KEY_UID, uid)
                    .putString(KEY_EMAIL, email)
                    .putString(KEY_NAME, name)
                    .putString(KEY_PHOTO, photo)
                    .apply();
            } else if (prefs.getBoolean(KEY_SIGNED_IN, false) && prefs.getString(KEY_UID, "").isEmpty()) {
                // Legacy pre-Firebase local sign-in without Firebase UID: clear so user can sign in cleanly with Firebase
                prefs.edit().clear().apply();
            }
        } catch (Throwable t) {
            logDebug("syncPrefsFromFirebase failed", t);
        }
    }

    private boolean isDebug() {
        try {
            return (activity.getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        } catch (Exception e) {
            return false;
        }
    }

    private void logDebug(String msg, Throwable t) {
        if (isDebug()) {
            Log.d(TAG, msg + (t != null ? " (" + t.getClass().getName() + ": " + t.getMessage() + ")" : ""));
        }
    }

    private boolean activityGone() {
        return destroyed || activity.isFinishing() || activity.isDestroyed();
    }

    private String webClientId() {
        try {
            int resId = activity.getResources().getIdentifier("default_web_client_id", "string", activity.getPackageName());
            if (resId != 0) {
                String id = activity.getString(resId);
                if (id != null && !id.trim().isEmpty() && !id.contains(PLACEHOLDER) && id.trim().endsWith(".apps.googleusercontent.com")) {
                    return id.trim();
                }
            }
        } catch (Exception ignored) {
        }
        return FALLBACK_WEB_CLIENT_ID;
    }

    private boolean isConfigured() {
        String id = webClientId();
        return !id.isEmpty() && !id.contains(PLACEHOLDER) && id.endsWith(".apps.googleusercontent.com");
    }

    private JSONObject buildUserJson() {
        JSONObject o = new JSONObject();
        try {
            FirebaseAuth auth = getFirebaseAuth();
            FirebaseUser u = auth != null ? auth.getCurrentUser() : null;
            boolean signedIn = (u != null);
            String uid = signedIn ? u.getUid() : "";
            String email = signedIn ? (u.getEmail() != null ? u.getEmail() : prefs.getString(KEY_EMAIL, "")) : "";
            String name = signedIn ? (u.getDisplayName() != null ? u.getDisplayName() : prefs.getString(KEY_NAME, "")) : "";
            String photo = signedIn ? (u.getPhotoUrl() != null ? u.getPhotoUrl().toString() : prefs.getString(KEY_PHOTO, "")) : "";
            o.put("signedIn", signedIn);
            o.put("uid", uid);
            o.put("firebaseUid", uid);
            o.put("sub", uid);
            o.put("email", email);
            o.put("name", name);
            o.put("photoUrl", photo);
            o.put("configured", isConfigured());
        } catch (Exception ignored) {
        }
        return o;
    }

    private String statusJson() {
        return buildUserJson().toString();
    }

    @JavascriptInterface
    public String getStatus() {
        return statusJson();
    }

    @JavascriptInterface
    public String getCurrentUser() {
        return statusJson();
    }

    @JavascriptInterface
    public void signIn() {
        signInWithGoogle("");
    }

    @JavascriptInterface
    public void signInWithGoogle(final String reqId) {
        final String safeReqId = reqId == null ? "" : reqId;
        activity.runOnUiThread(() -> {
            if (activityGone()) return;
            if (!isConfigured()) {
                notifyWeb(safeReqId, "signin", "not_configured");
                return;
            }
            if (clearing || busy) {
                notifyWeb(safeReqId, "signin", "busy");
                return;
            }
            busy = true;
            final int gen = generation;
            startGoogleIdRequest(safeReqId, gen, false);
        });
    }

    private void startGoogleIdRequest(final String reqId, final int gen, final boolean useSiwgFallback) {
        try {
            CredentialManager credentialManager = CredentialManager.create(activity);
            GetCredentialRequest.Builder reqBuilder = new GetCredentialRequest.Builder();
            if (!useSiwgFallback) {
                GetGoogleIdOption googleIdOption = new GetGoogleIdOption.Builder()
                    .setFilterByAuthorizedAccounts(false)
                    .setServerClientId(webClientId())
                    .setAutoSelectEnabled(false)
                    .build();
                reqBuilder.addCredentialOption(googleIdOption);
            } else {
                GetSignInWithGoogleOption siwgOption = new GetSignInWithGoogleOption.Builder(webClientId()).build();
                reqBuilder.addCredentialOption(siwgOption);
            }
            GetCredentialRequest request = reqBuilder.build();
            Executor executor = activity::runOnUiThread;
            CancellationSignal signal = new CancellationSignal();
            signInSignal = signal;
            credentialManager.getCredentialAsync(
                activity,
                request,
                signal,
                executor,
                new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                    @Override
                    public void onResult(GetCredentialResponse response) {
                        if (gen != generation || activityGone()) {
                            logDebug("ignoring stale sign-in result", null);
                            return;
                        }
                        signInSignal = null;
                        handleCredential(response.getCredential(), reqId, gen);
                    }

                    @Override
                    public void onError(GetCredentialException e) {
                        if (gen != generation || activityGone()) {
                            logDebug("ignoring stale sign-in error", e);
                            return;
                        }
                        signInSignal = null;
                        if (!useSiwgFallback && (e instanceof NoCredentialException)) {
                            logDebug("GetGoogleIdOption had no credentials; falling back to GetSignInWithGoogleOption", e);
                            startGoogleIdRequest(reqId, gen, true);
                            return;
                        }
                        busy = false;
                        logDebug("sign-in error", e);
                        String err;
                        if (isConfigError(e)) err = "config_error";
                        else if (e instanceof GetCredentialCancellationException) err = "cancelled";
                        else if (e instanceof NoCredentialException) err = "no_credential";
                        else err = "signin_failed";
                        notifyWeb(reqId, "signin", err);
                    }
                }
            );
        } catch (Exception e) {
            busy = false;
            signInSignal = null;
            logDebug("sign-in could not start", e);
            notifyWeb(reqId, "signin", "signin_failed");
        }
    }

    private static boolean isConfigError(Throwable e) {
        int depth = 0;
        for (Throwable t = e; t != null && depth < 8; t = t.getCause(), depth++) {
            String m = t.getMessage();
            if (m == null) continue;
            String lower = m.toLowerCase(java.util.Locale.ROOT);
            if (lower.contains("[16]") || lower.contains("reauth") || lower.contains("[10]")
                    || lower.contains("developer_error") || lower.contains("developer console is not set up")
                    || lower.contains("invalid_audience") || lower.contains("[28444]")) {
                return true;
            }
        }
        return false;
    }

    private void handleCredential(Credential credential, final String reqId, final int gen) {
        try {
            if (credential instanceof CustomCredential
                && (GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType())
                    || GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_SIWG_CREDENTIAL.equals(credential.getType()))) {
                GoogleIdTokenCredential google = GoogleIdTokenCredential.createFrom(((CustomCredential) credential).getData());
                final String idToken = google.getIdToken();
                final String fallbackEmail = google.getId() == null ? "" : google.getId();
                final String fallbackName = google.getDisplayName() == null ? "" : google.getDisplayName();
                final String fallbackPhoto = google.getProfilePictureUri() == null ? "" : google.getProfilePictureUri().toString();
                if (idToken == null || idToken.trim().isEmpty()) {
                    busy = false;
                    notifyWeb(reqId, "signin", "missing_id_token");
                    return;
                }
                FirebaseAuth auth = getFirebaseAuth();
                if (auth == null) {
                    busy = false;
                    notifyWeb(reqId, "signin", "firebase_unavailable");
                    return;
                }
                AuthCredential firebaseCred = GoogleAuthProvider.getCredential(idToken, null);
                auth.signInWithCredential(firebaseCred)
                    .addOnCompleteListener(activity, task -> {
                        if (gen != generation || activityGone()) return;
                        busy = false;
                        if (task.isSuccessful() && auth.getCurrentUser() != null) {
                            FirebaseUser u = auth.getCurrentUser();
                            String uid = u.getUid();
                            String email = u.getEmail() != null ? u.getEmail() : fallbackEmail;
                            String name = u.getDisplayName() != null ? u.getDisplayName() : fallbackName;
                            String photo = u.getPhotoUrl() != null ? u.getPhotoUrl().toString() : fallbackPhoto;
                            prefs.edit()
                                .putBoolean(KEY_SIGNED_IN, true)
                                .putString(KEY_UID, uid)
                                .putString(KEY_EMAIL, email)
                                .putString(KEY_NAME, name)
                                .putString(KEY_PHOTO, photo)
                                .apply();
                            notifyWeb(reqId, "signin", null);
                        } else {
                            logDebug("Firebase signInWithCredential failed", task.getException());
                            notifyWeb(reqId, "signin", "firebase_auth_failed");
                        }
                    });
                return;
            }
            busy = false;
            notifyWeb(reqId, "signin", "unsupported_credential");
        } catch (Exception e) {
            busy = false;
            logDebug("credential handling failed", e);
            notifyWeb(reqId, "signin", "signin_failed");
        }
    }

    @JavascriptInterface
    public void signOut() {
        signOut("");
    }

    @JavascriptInterface
    public void signOut(final String reqId) {
        final String safeReqId = reqId == null ? "" : reqId;
        generation++;
        // Clear local sync state first so nothing writes an empty object to Firestore!
        if (cloudSyncBridge != null) {
            cloudSyncBridge.clearLocalForSignOut();
        }
        try {
            FirebaseAuth auth = getFirebaseAuth();
            if (auth != null) auth.signOut();
        } catch (Throwable t) {
            logDebug("FirebaseAuth.signOut failed", t);
        }
        prefs.edit().clear().apply();
        activity.runOnUiThread(() -> {
            cancelSignInSignal();
            busy = false;
            if (activityGone()) return;
            clearCredentialManagerState(safeReqId, "signout");
        });
    }

    @JavascriptInterface
    public void deleteAccountAndCloudData(final String reqId) {
        final String safeReqId = reqId == null ? "" : reqId;
        activity.runOnUiThread(() -> {
            if (activityGone()) return;
            if (busy || clearing) {
                notifyWeb(safeReqId, "delete_account", "busy");
                return;
            }
            FirebaseAuth auth = getFirebaseAuth();
            FirebaseUser user = auth != null ? auth.getCurrentUser() : null;
            if (user == null) {
                if (cloudSyncBridge != null) cloudSyncBridge.clearLocalForSignOut();
                prefs.edit().clear().apply();
                notifyWeb(safeReqId, "delete_account", "not_signed_in");
                return;
            }
            busy = true;
            generation++;
            final String uid = user.getUid();
            // Cancel any pending debounced sync write so it cannot recreate users/{uid}
            if (cloudSyncBridge != null) {
                cloudSyncBridge.cancelPendingWrites();
            }
            // Step 1: Delete Firestore user document first (while still authenticated as uid)
            FirebaseFirestore.getInstance()
                .collection("users")
                .document(uid)
                .delete()
                .addOnCompleteListener(activity, docTask -> {
                    if (activityGone()) return;
                    if (!docTask.isSuccessful()) {
                        logDebug("Firestore user doc delete failed (continuing to auth delete)", docTask.getException());
                    }
                    // Step 2: Delete FirebaseAuth user
                    user.delete().addOnCompleteListener(activity, delTask -> {
                        if (activityGone()) return;
                        busy = false;
                        if (delTask.isSuccessful()) {
                            if (cloudSyncBridge != null) cloudSyncBridge.clearLocalForSignOut();
                            prefs.edit().clear().apply();
                            clearCredentialManagerState(safeReqId, "delete_account");
                        } else {
                            Exception ex = delTask.getException();
                            logDebug("FirebaseAuth user.delete failed", ex);
                            if (ex instanceof FirebaseAuthRecentLoginRequiredException) {
                                notifyWeb(safeReqId, "delete_account", "reauth_required");
                            } else {
                                notifyWeb(safeReqId, "delete_account", "delete_failed");
                            }
                        }
                    });
                });
        });
    }

    private void clearCredentialManagerState(final String reqId, final String eventName) {
        clearing = true;
        try {
            CredentialManager credentialManager = CredentialManager.create(activity);
            credentialManager.clearCredentialStateAsync(
                new ClearCredentialStateRequest(),
                new CancellationSignal(),
                activity::runOnUiThread,
                new CredentialManagerCallback<Void, ClearCredentialException>() {
                    @Override
                    public void onResult(Void result) {
                        clearing = false;
                        if (activityGone()) return;
                        notifyWeb(reqId, eventName, null);
                    }

                    @Override
                    public void onError(ClearCredentialException e) {
                        clearing = false;
                        logDebug("clearCredentialState failed (local sign-out done)", e);
                        if (activityGone()) return;
                        notifyWeb(reqId, eventName, null);
                    }
                }
            );
        } catch (Exception e) {
            clearing = false;
            logDebug("clearCredentialState could not start", e);
            notifyWeb(reqId, eventName, null);
        }
    }

    private void cancelSignInSignal() {
        CancellationSignal s = signInSignal;
        signInSignal = null;
        if (s != null) {
            try { s.cancel(); } catch (Exception ignored) { }
        }
    }

    public void cancelPending() {
        destroyed = true;
        generation++;
        busy = false;
        activity.runOnUiThread(this::cancelSignInSignal);
    }

    private static String jsQuote(String s) {
        return JSONObject.quote(s)
            .replace("\u2028", "\\u2028")
            .replace("\u2029", "\\u2029");
    }

    private void notifyWeb(final String reqId, final String event, final String error) {
        final JSONObject userObj = buildUserJson();
        final String status = userObj.toString();
        final JSONObject evObj = new JSONObject();
        try {
            evObj.put("reqId", reqId == null ? "" : reqId);
            evObj.put("event", event);
            evObj.put("ok", error == null);
            evObj.put("error", error == null ? JSONObject.NULL : error);
            evObj.put("user", userObj);
        } catch (Exception ignored) {
        }
        final String evJson = evObj.toString();
        final String js = "(function(){try{"
            + "if(typeof window.__onAuthEvent==='function'){window.__onAuthEvent(" + jsQuote(evJson) + ");}"
            + "if(typeof window.__lsAuthResult==='function'){window.__lsAuthResult("
            + jsQuote(status) + "," + jsQuote(event) + "," + (error == null ? "null" : jsQuote(error)) + ");}"
            + "}catch(_){}})();";
        activity.runOnUiThread(() -> {
            if (activityGone()) return;
            try {
                if (activity.getBridge() != null && activity.getBridge().getWebView() != null) {
                    WebView wv = activity.getBridge().getWebView();
                    wv.evaluateJavascript(js, null);
                }
            } catch (Exception ignored) {
            }
        });
    }
}
