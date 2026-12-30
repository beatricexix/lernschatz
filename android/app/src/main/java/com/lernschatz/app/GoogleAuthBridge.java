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

import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;

import org.json.JSONObject;

import java.util.concurrent.Executor;

/**
 * Optional "Sign in with Google" bridge, exposed to the WebView as window.LernSchatzAuth.
 * Sign-in is never required: the app works fully when signed out.
 * JS API:
 *   LernSchatzAuth.getStatus()  -> JSON string {"signedIn":bool,"email":string,"name":string,"configured":bool}
 *   LernSchatzAuth.signIn()     -> opens the Google account picker (async)
 *   LernSchatzAuth.signOut()    -> clears the locally stored sign-in state (async)
 * Results are delivered to JS via window.LernSchatzAuth._onResult(statusJson, event, errorOrNull)
 * and the DOM event "lernschatz:authchange". The native side calls window.__lsAuthResult.
 */
public class GoogleAuthBridge {
    private static final String TAG = "LernSchatzAuth";
    private static final String PREFS = "lernschatz_google_auth";
    private static final String KEY_SIGNED_IN = "signedIn";
    private static final String KEY_EMAIL = "email";
    private static final String KEY_NAME = "name";
    private static final String KEY_PHOTO = "photoUrl";
    private static final String PLACEHOLDER = "YOUR_WEB_CLIENT_ID";

    private final MainActivity activity;
    private final SharedPreferences prefs;
    private volatile boolean busy = false;
    // Incremented on every sign-out / cancel; results carrying an older generation are ignored.
    private volatile int generation = 0;
    // True while clearCredentialStateAsync of a sign-out is still running.
    private volatile boolean clearing = false;
    private volatile boolean destroyed = false;
    private CancellationSignal signInSignal = null;

    public GoogleAuthBridge(MainActivity activity) {
        this.activity = activity;
        this.prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    private boolean isDebug() {
        try {
            return (activity.getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        } catch (Exception e) {
            return false;
        }
    }

    private void logDebug(String msg, Throwable t) {
        if (isDebug()) Log.d(TAG, msg + (t != null ? " (" + t.getClass().getName() + ": " + t.getMessage() + ")" : ""));
    }

    private boolean activityGone() {
        return destroyed || activity.isFinishing() || activity.isDestroyed();
    }

    private String webClientId() {
        try {
            String id = activity.getString(R.string.default_web_client_id);
            return id == null ? "" : id.trim();
        } catch (Exception e) {
            return "";
        }
    }

    private boolean isConfigured() {
        String id = webClientId();
        return !id.isEmpty() && !id.contains(PLACEHOLDER) && id.endsWith(".apps.googleusercontent.com");
    }

    private String statusJson() {
        JSONObject o = new JSONObject();
        try {
            boolean signedIn = prefs.getBoolean(KEY_SIGNED_IN, false);
            o.put("signedIn", signedIn);
            o.put("email", signedIn ? prefs.getString(KEY_EMAIL, "") : "");
            o.put("name", signedIn ? prefs.getString(KEY_NAME, "") : "");
            o.put("photoUrl", signedIn ? prefs.getString(KEY_PHOTO, "") : "");
            o.put("configured", isConfigured());
        } catch (Exception ignored) {
        }
        return o.toString();
    }

    @JavascriptInterface
    public String getStatus() {
        return statusJson();
    }

    @JavascriptInterface
    public void signIn() {
        activity.runOnUiThread(() -> {
            if (activityGone()) return;
            if (!isConfigured()) {
                notifyWeb("signin", "not_configured");
                return;
            }
            if (clearing) {
                // a sign-out is still clearing the credential state: do not start yet
                notifyWeb("signin", "busy");
                return;
            }
            if (busy) {
                notifyWeb("signin", "busy");
                return;
            }
            busy = true;
            final int gen = generation;
            try {
                CredentialManager credentialManager = CredentialManager.create(activity);
                GetSignInWithGoogleOption option = new GetSignInWithGoogleOption.Builder(webClientId()).build();
                GetCredentialRequest request = new GetCredentialRequest.Builder()
                    .addCredentialOption(option)
                    .build();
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
                            busy = false;
                            signInSignal = null;
                            handleCredential(response.getCredential());
                        }

                        @Override
                        public void onError(GetCredentialException e) {
                            if (gen != generation || activityGone()) {
                                logDebug("ignoring stale sign-in error", e);
                                return;
                            }
                            busy = false;
                            signInSignal = null;
                            logDebug("sign-in error", e);
                            String err;
                            if (isConfigError(e)) err = "config_error";
                            else if (e instanceof GetCredentialCancellationException) err = "cancelled";
                            else if (e instanceof NoCredentialException) err = "no_credential";
                            else err = "signin_failed";
                            notifyWeb("signin", err);
                        }
                    }
                );
            } catch (Exception e) {
                busy = false;
                signInSignal = null;
                logDebug("sign-in could not start", e);
                notifyWeb("signin", "signin_failed");
            }
        });
    }

    /** Google reports OAuth configuration problems through generic credential errors. */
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

    private void handleCredential(Credential credential) {
        try {
            if (credential instanceof CustomCredential
                && (GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType())
                    || GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_SIWG_CREDENTIAL.equals(credential.getType()))) {
                GoogleIdTokenCredential google = GoogleIdTokenCredential.createFrom(((CustomCredential) credential).getData());
                String email = google.getId() == null ? "" : google.getId();
                String name = google.getDisplayName() == null ? "" : google.getDisplayName();
                String photoUrl = google.getProfilePictureUri() == null ? "" : google.getProfilePictureUri().toString();
                prefs.edit()
                    .putBoolean(KEY_SIGNED_IN, true)
                    .putString(KEY_EMAIL, email)
                    .putString(KEY_NAME, name)
                    .putString(KEY_PHOTO, photoUrl)
                    .apply();
                notifyWeb("signin", null);
                return;
            }
            notifyWeb("signin", "unsupported_credential");
        } catch (Exception e) {
            logDebug("credential handling failed", e);
            notifyWeb("signin", "signin_failed");
        }
    }

    @JavascriptInterface
    public void signOut() {
        // invalidate any in-flight sign-in so its late result cannot sign the user back in
        generation++;
        prefs.edit().clear().apply();
        activity.runOnUiThread(() -> {
            cancelSignInSignal();
            busy = false;
            if (activityGone()) return;
            if (activity.getBridge() != null && activity.getBridge().getWebView() != null) { activity.getBridge().getWebView().clearCache(true); }
            clearing = true;
            final int gen = generation;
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
                            notifyWeb("signout", null);
                        }

                        @Override
                        public void onError(ClearCredentialException e) {
                            clearing = false;
                            logDebug("clearCredentialState failed (local sign-out done)", e);
                            if (activityGone()) return;
                            // local data is cleared, but the provider state could not be reset: report honestly
                            notifyWeb("signout", "signout_clear_failed");
                        }
                    }
                );
            } catch (Exception e) {
                clearing = false;
                logDebug("clearCredentialState could not start (local sign-out done)", e);
                notifyWeb("signout", "signout_clear_failed");
            }
        });
    }

    private void cancelSignInSignal() {
        CancellationSignal s = signInSignal;
        signInSignal = null;
        if (s != null) {
            try { s.cancel(); } catch (Exception ignored) { }
        }
    }

    /** Called from MainActivity.onDestroy(): cancels a pending sign-in and drops later callbacks. */
    public void cancelPending() {
        destroyed = true;
        generation++;
        busy = false;
        activity.runOnUiThread(this::cancelSignInSignal);
    }

    /** JSON string literal safe to embed in evaluateJavascript (also escapes U+2028 / U+2029). */
    private static String jsQuote(String s) {
        return JSONObject.quote(s)
            .replace("\u2028", "\\u2028")
            .replace("\u2029", "\\u2029");
    }

    private void notifyWeb(final String event, final String error) {
        final String status = statusJson();
        final String js = "window.__lsAuthResult && window.__lsAuthResult("
            + jsQuote(status) + ", " + jsQuote(event) + ", "
            + (error == null ? "null" : jsQuote(error)) + ");";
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
