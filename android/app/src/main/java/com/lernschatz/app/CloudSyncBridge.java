package com.lernschatz.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseUser;
import com.google.firebase.firestore.DocumentReference;
import com.google.firebase.firestore.DocumentSnapshot;
import com.google.firebase.firestore.FirebaseFirestore;
import com.google.firebase.firestore.SetOptions;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/**
 * Native Cloud Firestore sync bridge (europe-west3) + local SharedPreferences mirror.
 * Exposed to WebView as window.LernSchatzCloudSync.
 *
 * Strictly separate from Play Billing and 7-day offline grace (OfflineGraceStore).
 * Never uploads ls_demo_*, ls_scan_sets_v1, or billing/grace keys.
 * Always reads users/{uid} from Firestore BEFORE writing on a new session/device.
 */
public class CloudSyncBridge {
    private static final String TAG = "LernSchatzCloudSync";
    private static final String PREFS = "lernschatz_cloud_mirror";
    private static final String KEY_MIRROR_JSON = "mirror_json";
    private static final String KEY_SYNCED_XP = "synced_xp";
    private static final String KEY_LAST_UID = "last_uid";
    private static final int SCHEMA_VERSION = 1;
    private static final long DEBOUNCE_MS = 3000L;

    public static final String STATE_SAVED = "saved";
    public static final String STATE_SYNCING = "syncing";
    public static final String STATE_WAITING = "waiting_for_internet";
    public static final String STATE_SIGNED_OUT = "signed_out";

    private final MainActivity activity;
    private final WebView webView;
    private final SharedPreferences prefs;
    private final Handler handler = new Handler(Looper.getMainLooper());

    private volatile String syncState = STATE_SIGNED_OUT;
    private volatile String pulledUid = null;
    private volatile boolean pullInFlight = false;
    private volatile boolean destroyed = false;
    private JSONObject pendingSnapshot = null;

    private final Runnable debouncedWriteTask = () -> flushPendingInternal(false);

    public CloudSyncBridge(MainActivity activity, WebView webView) {
        this.activity = activity;
        this.webView = webView;
        this.prefs = activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        FirebaseUser u = currentUser();
        this.syncState = (u == null) ? STATE_SIGNED_OUT : (isOnline() ? STATE_SAVED : STATE_WAITING);
    }

    private FirebaseUser currentUser() {
        try {
            return FirebaseAuth.getInstance().getCurrentUser();
        } catch (Throwable t) {
            return null;
        }
    }

    private boolean isOnline() {
        try {
            ConnectivityManager cm = (ConnectivityManager) activity.getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network net = cm.getActiveNetwork();
            if (net == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(net);
            return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        } catch (Throwable t) {
            return false;
        }
    }

    private static boolean isForbiddenKey(String key) {
        if (key == null) return true;
        String k = key.toLowerCase(Locale.ROOT);
        return k.startsWith("ls_demo_")
            || k.equals("ls_scan_sets_v1")
            || k.startsWith("ls_scan_")
            || k.startsWith("ls_sub_")
            || k.startsWith("ls_billing_")
            || k.startsWith("ls_grace_")
            || k.startsWith("ls_offline_grace")
            || k.contains("billing")
            || k.contains("purchasetoken")
            || k.contains("purchase_token");
    }

    private static JSONObject sanitizeSnapshot(JSONObject raw) {
        JSONObject clean = new JSONObject();
        if (raw == null) return clean;
        try {
            clean.put("schemaVersion", Math.max(SCHEMA_VERSION, raw.optInt("schemaVersion", SCHEMA_VERSION)));
            long xp = Math.max(0L, raw.optLong("xp", 0L));
            clean.put("xp", xp);
            clean.put("lv", deriveLevel(xp));
            clean.put("updatedAt", raw.optLong("updatedAt", System.currentTimeMillis()));

            // Union sets: lessons, badges
            clean.put("lessons", sanitizeStringArray(raw.optJSONArray("lessons")));
            clean.put("badges", sanitizeStringArray(raw.optJSONArray("badges")));

            // Solved map (ls_solve_v7_*)
            JSONObject solvedIn = raw.optJSONObject("solved");
            JSONObject solvedOut = new JSONObject();
            if (solvedIn != null) {
                Iterator<String> it = solvedIn.keys();
                while (it.hasNext()) {
                    String k = it.next();
                    if (!isForbiddenKey(k)) {
                        solvedOut.put(k, solvedIn.get(k));
                    }
                }
            }
            clean.put("solved", solvedOut);

            // Structured sections with updatedAt
            copySection(raw, clean, "profile");
            copySection(raw, clean, "setup");
            copySection(raw, clean, "probenPlaner");
            copySection(raw, clean, "monsters");
            copySection(raw, clean, "settings");
        } catch (Exception e) {
            Log.w(TAG, "sanitizeSnapshot error: " + e.getMessage());
        }
        return clean;
    }

    private static void copySection(JSONObject src, JSONObject dst, String name) {
        try {
            Object val = src.opt(name);
            if (val instanceof JSONObject) {
                JSONObject o = (JSONObject) val;
                JSONObject out = new JSONObject();
                Iterator<String> it = o.keys();
                while (it.hasNext()) {
                    String k = it.next();
                    if (!isForbiddenKey(k)) out.put(k, o.get(k));
                }
                dst.put(name, out);
            }
        } catch (Exception ignored) {
        }
    }

    private static JSONArray sanitizeStringArray(JSONArray arr) {
        JSONArray out = new JSONArray();
        if (arr == null) return out;
        Set<String> seen = new LinkedHashSet<>();
        for (int i = 0; i < arr.length(); i++) {
            String s = arr.optString(i, "");
            if (!s.isEmpty() && !isForbiddenKey(s) && seen.add(s)) {
                out.put(s);
            }
        }
        return out;
    }

    private static int deriveLevel(long xp) {
        if (xp <= 0) return 1;
        return (int) (xp / 100L) + 1;
    }

    private JSONObject readMirror() {
        try {
            String s = prefs.getString(KEY_MIRROR_JSON, "");
            if (s != null && !s.isEmpty()) {
                return sanitizeSnapshot(new JSONObject(s));
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    private void writeMirror(JSONObject snap, String uid, long syncedXp) {
        try {
            SharedPreferences.Editor ed = prefs.edit().putString(KEY_MIRROR_JSON, snap.toString());
            if (uid != null && !uid.isEmpty()) ed.putString(KEY_LAST_UID, uid);
            if (syncedXp >= 0) ed.putLong(KEY_SYNCED_XP, syncedXp);
            ed.apply();
        } catch (Exception ignored) {
        }
    }

    private void setSyncState(String newState) {
        this.syncState = newState;
        emitEvent("", "state", true, null, null);
    }

    @JavascriptInterface
    public String getSyncState() {
        FirebaseUser u = currentUser();
        if (u == null) return STATE_SIGNED_OUT;
        if (!isOnline() && pendingSnapshot != null) return STATE_WAITING;
        return syncState;
    }

    @JavascriptInterface
    public String getLocalMirror() {
        JSONObject m = readMirror();
        return m != null ? m.toString() : "{}";
    }

    @JavascriptInterface
    public void pushSnapshot(final String json) {
        if (destroyed || json == null || json.trim().isEmpty()) return;
        try {
            JSONObject clean = sanitizeSnapshot(new JSONObject(json));
            FirebaseUser u = currentUser();
            // Always update native SharedPreferences mirror immediately
            writeMirror(clean, u != null ? u.getUid() : null, -1L);
            if (u == null) {
                syncState = STATE_SIGNED_OUT;
                return;
            }
            synchronized (this) {
                pendingSnapshot = clean;
            }
            // If we haven't read cloud yet for this uid, pull & merge first (never overwrite cloud blindly!)
            if (!u.getUid().equals(pulledUid)) {
                if (!pullInFlight) {
                    pullAndMerge("");
                }
                return;
            }
            if (!isOnline()) {
                setSyncState(STATE_WAITING);
                return;
            }
            handler.removeCallbacks(debouncedWriteTask);
            handler.postDelayed(debouncedWriteTask, DEBOUNCE_MS);
        } catch (Exception e) {
            Log.w(TAG, "pushSnapshot parse error: " + e.getMessage());
        }
    }

    @JavascriptInterface
    public void pullAndMerge(final String reqId) {
        final String safeReqId = reqId == null ? "" : reqId;
        if (destroyed) return;
        final FirebaseUser u = currentUser();
        if (u == null) {
            setSyncState(STATE_SIGNED_OUT);
            emitEvent(safeReqId, "pull", false, "signed_out", null);
            return;
        }
        final String uid = u.getUid();
        pullInFlight = true;
        setSyncState(isOnline() ? STATE_SYNCING : STATE_WAITING);

        DocumentReference docRef = FirebaseFirestore.getInstance().collection("users").document(uid);
        docRef.get().addOnCompleteListener(task -> {
            pullInFlight = false;
            if (destroyed) return;
            FirebaseUser nowUser = currentUser();
            if (nowUser == null || !uid.equals(nowUser.getUid())) {
                // Signed out while pull was in flight: do not write anything!
                return;
            }
            if (!task.isSuccessful()) {
                Log.w(TAG, "Firestore pull failed: " + (task.getException() != null ? task.getException().getMessage() : "unknown"));
                setSyncState(isOnline() ? STATE_SAVED : STATE_WAITING);
                emitEvent(safeReqId, "pull", false, "pull_failed", null);
                return;
            }

            DocumentSnapshot doc = task.getResult();
            JSONObject cloud = (doc != null && doc.exists() && doc.getData() != null)
                ? sanitizeSnapshot(mapToJson(doc.getData()))
                : null;

            JSONObject local;
            synchronized (this) {
                local = pendingSnapshot != null ? pendingSnapshot : readMirror();
            }

            long lastSyncedXp = uid.equals(prefs.getString(KEY_LAST_UID, "")) ? prefs.getLong(KEY_SYNCED_XP, 0L) : 0L;
            JSONObject merged = mergeSnapshots(cloud, local, lastSyncedXp);
            long mergedXp = merged.optLong("xp", 0L);

            pulledUid = uid;
            writeMirror(merged, uid, mergedXp);

            // Only write back to Firestore if cloud was missing or merged differs from cloud
            boolean needsWrite = (cloud == null) || !snapshotsEqual(cloud, merged);
            if (needsWrite && merged.optLong("xp", 0L) >= 0) {
                synchronized (this) {
                    pendingSnapshot = merged;
                }
                flushPendingInternal(true);
            } else {
                synchronized (this) {
                    pendingSnapshot = null;
                }
                setSyncState(STATE_SAVED);
            }

            emitEvent(safeReqId, "pull", true, null, merged);
        });
    }

    @JavascriptInterface
    public void flushNow() {
        flushPending();
    }

    /** Called from MainActivity.onPause() to flush any pending debounced write immediately. */
    public void flushPending() {
        handler.removeCallbacks(debouncedWriteTask);
        flushPendingInternal(false);
    }

    public void cancelPendingWrites() {
        handler.removeCallbacks(debouncedWriteTask);
        synchronized (this) {
            pendingSnapshot = null;
        }
    }

    /** Called on sign-out or account deletion: clears local mirror WITHOUT writing to Firestore. */
    public void clearLocalForSignOut() {
        cancelPendingWrites();
        pulledUid = null;
        pullInFlight = false;
        prefs.edit().clear().apply();
        syncState = STATE_SIGNED_OUT;
    }

    public void destroy() {
        destroyed = true;
        flushPending();
        handler.removeCallbacksAndMessages(null);
    }

    private void flushPendingInternal(boolean afterPull) {
        final FirebaseUser u = currentUser();
        if (u == null) {
            syncState = STATE_SIGNED_OUT;
            return;
        }
        final String uid = u.getUid();
        if (!uid.equals(pulledUid)) {
            if (!afterPull && !pullInFlight) {
                pullAndMerge("");
            }
            return;
        }
        final JSONObject snap;
        synchronized (this) {
            snap = pendingSnapshot;
            if (snap == null) return;
        }
        if (!isOnline()) {
            setSyncState(STATE_WAITING);
            return;
        }

        setSyncState(STATE_SYNCING);
        Map<String, Object> data = jsonToMap(snap);
        data.put("schemaVersion", SCHEMA_VERSION);
        data.put("firebaseUid", uid);
        data.put("syncedAt", System.currentTimeMillis());

        FirebaseFirestore.getInstance()
            .collection("users")
            .document(uid)
            .set(data, SetOptions.merge())
            .addOnCompleteListener(task -> {
                if (destroyed) return;
                FirebaseUser nowUser = currentUser();
                if (nowUser == null || !uid.equals(nowUser.getUid())) return;
                if (task.isSuccessful()) {
                    synchronized (this) {
                        if (pendingSnapshot == snap) {
                            pendingSnapshot = null;
                        }
                    }
                    writeMirror(snap, uid, snap.optLong("xp", 0L));
                    setSyncState(STATE_SAVED);
                    emitEvent("", "push", true, null, snap);
                } else {
                    Log.w(TAG, "Firestore push failed: " + (task.getException() != null ? task.getException().getMessage() : "unknown"));
                    setSyncState(isOnline() ? STATE_WAITING : STATE_WAITING);
                    emitEvent("", "push", false, "push_failed", null);
                }
            });
    }

    /**
     * Safe deterministic merge:
     * - XP: monotonic + offline delta (cloudXp + max(0, localXp - baseXp), floored at max(cloudXp, localXp))
     * - Lv: derived from merged XP
     * - lessons / badges: set union
     * - solved: key union (preferring richer/higher value)
     * - profile / setup / probenPlaner / monsters / settings: last-write-wins by updatedAt
     */
    private static JSONObject mergeSnapshots(JSONObject cloud, JSONObject local, long baseSyncedXp) {
        if (cloud == null && local == null) {
            return sanitizeSnapshot(new JSONObject());
        }
        if (cloud == null) {
            return sanitizeSnapshot(local);
        }
        if (local == null) {
            return sanitizeSnapshot(cloud);
        }

        JSONObject out = new JSONObject();
        try {
            out.put("schemaVersion", Math.max(SCHEMA_VERSION,
                Math.max(cloud.optInt("schemaVersion", 1), local.optInt("schemaVersion", 1))));

            long cloudXp = Math.max(0L, cloud.optLong("xp", 0L));
            long localXp = Math.max(0L, local.optLong("xp", 0L));
            long safeBase = Math.max(0L, Math.min(baseSyncedXp, localXp));
            long localDelta = Math.max(0L, localXp - safeBase);
            long mergedXp = Math.max(cloudXp + localDelta, Math.max(cloudXp, localXp));
            out.put("xp", mergedXp);
            out.put("lv", deriveLevel(mergedXp));
            out.put("updatedAt", Math.max(cloud.optLong("updatedAt", 0L), local.optLong("updatedAt", 0L)));

            out.put("lessons", unionArrays(cloud.optJSONArray("lessons"), local.optJSONArray("lessons")));
            out.put("badges", unionArrays(cloud.optJSONArray("badges"), local.optJSONArray("badges")));
            out.put("solved", mergeSolved(cloud.optJSONObject("solved"), local.optJSONObject("solved")));

            mergeSectionByUpdatedAt(cloud, local, out, "profile");
            mergeSectionByUpdatedAt(cloud, local, out, "setup");
            mergeSectionByUpdatedAt(cloud, local, out, "probenPlaner");
            mergeSectionByUpdatedAt(cloud, local, out, "monsters");
            mergeSectionByUpdatedAt(cloud, local, out, "settings");
        } catch (Exception e) {
            Log.w(TAG, "mergeSnapshots error: " + e.getMessage());
        }
        return sanitizeSnapshot(out);
    }

    private static JSONArray unionArrays(JSONArray a, JSONArray b) {
        Set<String> set = new LinkedHashSet<>();
        if (a != null) {
            for (int i = 0; i < a.length(); i++) {
                String s = a.optString(i, "");
                if (!s.isEmpty() && !isForbiddenKey(s)) set.add(s);
            }
        }
        if (b != null) {
            for (int i = 0; i < b.length(); i++) {
                String s = b.optString(i, "");
                if (!s.isEmpty() && !isForbiddenKey(s)) set.add(s);
            }
        }
        JSONArray res = new JSONArray();
        for (String s : set) res.put(s);
        return res;
    }

    private static JSONObject mergeSolved(JSONObject a, JSONObject b) {
        JSONObject res = new JSONObject();
        try {
            if (a != null) {
                Iterator<String> it = a.keys();
                while (it.hasNext()) {
                    String k = it.next();
                    if (!isForbiddenKey(k)) res.put(k, a.get(k));
                }
            }
            if (b != null) {
                Iterator<String> it = b.keys();
                while (it.hasNext()) {
                    String k = it.next();
                    if (isForbiddenKey(k)) continue;
                    Object bv = b.get(k);
                    if (!res.has(k)) {
                        res.put(k, bv);
                    } else {
                        Object av = res.get(k);
                        if (av instanceof Number && bv instanceof Number) {
                            res.put(k, Math.max(((Number) av).doubleValue(), ((Number) bv).doubleValue()));
                        } else if (String.valueOf(bv).length() > String.valueOf(av).length()) {
                            res.put(k, bv);
                        }
                    }
                }
            }
        } catch (Exception ignored) {
        }
        return res;
    }

    private static void mergeSectionByUpdatedAt(JSONObject cloud, JSONObject local, JSONObject out, String key) {
        try {
            JSONObject c = cloud.optJSONObject(key);
            JSONObject l = local.optJSONObject(key);
            if (c == null && l == null) return;
            if (c == null) { out.put(key, l); return; }
            if (l == null) { out.put(key, c); return; }
            long ct = c.optLong("updatedAt", cloud.optLong("updatedAt", 0L));
            long lt = l.optLong("updatedAt", local.optLong("updatedAt", 0L));
            out.put(key, lt >= ct ? l : c);
        } catch (Exception ignored) {
        }
    }

    private static boolean snapshotsEqual(JSONObject a, JSONObject b) {
        return a != null && b != null && a.toString().equals(b.toString());
    }

    private static Map<String, Object> jsonToMap(JSONObject obj) {
        Map<String, Object> map = new HashMap<>();
        if (obj == null) return map;
        Iterator<String> it = obj.keys();
        while (it.hasNext()) {
            String k = it.next();
            Object v = obj.opt(k);
            if (v == null || v == JSONObject.NULL) continue;
            if (v instanceof JSONObject) {
                map.put(k, jsonToMap((JSONObject) v));
            } else if (v instanceof JSONArray) {
                map.put(k, jsonToList((JSONArray) v));
            } else {
                map.put(k, v);
            }
        }
        return map;
    }

    private static List<Object> jsonToList(JSONArray arr) {
        List<Object> list = new ArrayList<>();
        if (arr == null) return list;
        for (int i = 0; i < arr.length(); i++) {
            Object v = arr.opt(i);
            if (v == null || v == JSONObject.NULL) continue;
            if (v instanceof JSONObject) list.add(jsonToMap((JSONObject) v));
            else if (v instanceof JSONArray) list.add(jsonToList((JSONArray) v));
            else list.add(v);
        }
        return list;
    }

    @SuppressWarnings("unchecked")
    private static JSONObject mapToJson(Map<String, Object> map) {
        JSONObject obj = new JSONObject();
        if (map == null) return obj;
        for (Map.Entry<String, Object> e : map.entrySet()) {
            try {
                Object v = e.getValue();
                if (v == null) continue;
                if (v instanceof Map) obj.put(e.getKey(), mapToJson((Map<String, Object>) v));
                else if (v instanceof List) obj.put(e.getKey(), listToJson((List<Object>) v));
                else obj.put(e.getKey(), v);
            } catch (Exception ignored) {
            }
        }
        return obj;
    }

    @SuppressWarnings("unchecked")
    private static JSONArray listToJson(List<Object> list) {
        JSONArray arr = new JSONArray();
        if (list == null) return arr;
        for (Object v : list) {
            if (v == null) continue;
            if (v instanceof Map) arr.put(mapToJson((Map<String, Object>) v));
            else if (v instanceof List) arr.put(listToJson((List<Object>) v));
            else arr.put(v);
        }
        return arr;
    }

    private static String jsQuote(String s) {
        return JSONObject.quote(s)
            .replace("\u2028", "\\u2028")
            .replace("\u2029", "\\u2029");
    }

    private void emitEvent(final String reqId, final String event, final boolean ok, final String error, final JSONObject data) {
        final JSONObject ev = new JSONObject();
        try {
            ev.put("reqId", reqId == null ? "" : reqId);
            ev.put("event", event);
            ev.put("ok", ok);
            ev.put("state", getSyncState());
            ev.put("error", error == null ? JSONObject.NULL : error);
            if (data != null) ev.put("snapshot", data);
        } catch (Exception ignored) {
        }
        final String js = "(function(){try{if(typeof window.__onCloudSyncEvent==='function'){window.__onCloudSyncEvent("
            + jsQuote(ev.toString()) + ");}}catch(_){}})();";
        activity.runOnUiThread(() -> {
            if (destroyed || activity.isFinishing() || activity.isDestroyed() || webView == null) return;
            try {
                webView.evaluateJavascript(js, null);
            } catch (Exception ignored) {
            }
        });
    }
}
