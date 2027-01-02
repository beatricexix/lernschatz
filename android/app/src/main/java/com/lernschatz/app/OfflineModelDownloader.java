package com.lernschatz.app;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.os.StatFs;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.RandomAccessFile;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Resumable, Wi-Fi-guarded, SHA-256-verified downloader for optional LiteRT-LM offline models.
 * Stores files exclusively in context.getNoBackupFilesDir()/ai-models (never in APK assets,
 * never backed up to Android Auto Backup).
 */
public class OfflineModelDownloader {
    private static final String TAG = "LernSchatzOfflineAI";
    public static final long REQUIRED_FREE_MARGIN_BYTES = 1610612736L; // 1.5 GB safety margin

    public static final String MODEL_GEMMA4_E2B = "gemma4_e2b";
    public static final String MODEL_GEMMA4_E4B = "gemma4_e4b";

    public static final class ModelSpec {
        public final String id;
        public final String displayName;
        public final String fileName;
        public final String url;
        public final long expectedBytes;
        public final String sha256;
        public final int minRamGb;

        ModelSpec(String id, String displayName, String fileName, String url, long expectedBytes, String sha256, int minRamGb) {
            this.id = id;
            this.displayName = displayName;
            this.fileName = fileName;
            this.url = url;
            this.expectedBytes = expectedBytes;
            this.sha256 = sha256.toLowerCase(Locale.ROOT);
            this.minRamGb = minRamGb;
        }
    }

    public static final Map<String, ModelSpec> CATALOG;
    static {
        Map<String, ModelSpec> map = new LinkedHashMap<>();
        map.put(MODEL_GEMMA4_E2B, new ModelSpec(
            MODEL_GEMMA4_E2B,
            "Gemma 4 E2B (Empfohlen, ~2,48 GB)",
            "gemma-4-E2B-it.litertlm",
            "https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/ee5aff3ceb300961612fa38b314dd4ff8dfabea0/gemma-4-E2B-it.litertlm",
            2481831936L,
            "3bbd6af6e175fec302cf1a0ebbbf13a0dd15a446215e20abec980042d9f27415",
            6
        ));
        map.put(MODEL_GEMMA4_E4B, new ModelSpec(
            MODEL_GEMMA4_E4B,
            "Gemma 4 E4B (Flagship, ~3,49 GB)",
            "gemma-4-E4B-it.litertlm",
            "https://huggingface.co/litert-community/gemma-4-E4B-it-litert-lm/resolve/80a37bb066c198b9464c839124b8541c33d5463f/gemma-4-E4B-it.litertlm",
            3486040064L,
            "5fe10535721076d52470ace26f54952b1648fbbaf5e56f707e5432a74dc5bd1d",
            12
        ));
        CATALOG = Collections.unmodifiableMap(map);
    }

    public interface Listener {
        void onStateChanged(JSONObject stateJson);
    }

    private final Context context;
    private final File modelsDir;
    private final Listener listener;
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final AtomicBoolean pauseRequested = new AtomicBoolean(false);
    private final AtomicBoolean cancelRequested = new AtomicBoolean(false);
    private final AtomicBoolean running = new AtomicBoolean(false);

    private volatile String activeModelId = "";
    private volatile String currentState = "idle"; // idle | downloading | paused | verifying | completed | error
    private volatile int currentPercent = 0;
    private volatile long currentDownloadedBytes = 0L;
    private volatile long currentTotalBytes = 0L;
    private volatile String currentError = "";

    public OfflineModelDownloader(Context context, Listener listener) {
        this.context = context.getApplicationContext();
        this.listener = listener;
        this.modelsDir = new File(this.context.getNoBackupFilesDir(), "ai-models");
        if (!this.modelsDir.exists()) {
            //noinspection ResultOfMethodCallIgnored
            this.modelsDir.mkdirs();
        }
    }

    public File getModelsDir() {
        if (!modelsDir.exists()) {
            //noinspection ResultOfMethodCallIgnored
            modelsDir.mkdirs();
        }
        return modelsDir;
    }

    public File getModelFile(String modelId) {
        ModelSpec spec = CATALOG.get(modelId);
        if (spec == null) return null;
        return new File(getModelsDir(), spec.fileName);
    }

    public File getPartFile(String modelId) {
        ModelSpec spec = CATALOG.get(modelId);
        if (spec == null) return null;
        return new File(getModelsDir(), spec.fileName + ".part");
    }

    public boolean isModelInstalled(String modelId) {
        ModelSpec spec = CATALOG.get(modelId);
        if (spec == null) return false;
        File f = getModelFile(modelId);
        return f != null && f.isFile() && f.length() == spec.expectedBytes;
    }

    public long getAvailableStorageBytes() {
        try {
            StatFs stat = new StatFs(getModelsDir().getAbsolutePath());
            return stat.getAvailableBytes();
        } catch (Throwable t) {
            Log.w(TAG, "StatFs failed", t);
            return 0L;
        }
    }

    public boolean isOnWifi() {
        try {
            ConnectivityManager cm = (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network active = cm.getActiveNetwork();
            if (active == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(active);
            return caps != null && caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI);
        } catch (Throwable t) {
            Log.w(TAG, "Wi-Fi check failed", t);
            return false;
        }
    }

    public JSONArray getInstalledModelsJson() {
        JSONArray arr = new JSONArray();
        for (ModelSpec spec : CATALOG.values()) {
            File f = getModelFile(spec.id);
            if (f != null && f.isFile() && f.length() == spec.expectedBytes) {
                try {
                    JSONObject obj = new JSONObject();
                    obj.put("id", spec.id);
                    obj.put("displayName", spec.displayName);
                    obj.put("fileName", spec.fileName);
                    obj.put("sizeBytes", f.length());
                    arr.put(obj);
                } catch (Exception ignored) {}
            }
        }
        return arr;
    }

    public JSONArray getCatalogJson() {
        JSONArray arr = new JSONArray();
        for (ModelSpec spec : CATALOG.values()) {
            try {
                JSONObject obj = new JSONObject();
                obj.put("id", spec.id);
                obj.put("displayName", spec.displayName);
                obj.put("fileName", spec.fileName);
                obj.put("expectedBytes", spec.expectedBytes);
                obj.put("minRamGb", spec.minRamGb);
                obj.put("installed", isModelInstalled(spec.id));
                File part = getPartFile(spec.id);
                obj.put("partialBytes", (part != null && part.isFile()) ? part.length() : 0L);
                arr.put(obj);
            } catch (Exception ignored) {}
        }
        return arr;
    }

    public JSONObject getDownloadStateJson() {
        JSONObject obj = new JSONObject();
        try {
            obj.put("modelId", activeModelId);
            obj.put("state", currentState);
            obj.put("percent", currentPercent);
            obj.put("downloadedBytes", currentDownloadedBytes);
            obj.put("totalBytes", currentTotalBytes);
            obj.put("error", currentError);
        } catch (Exception ignored) {}
        return obj;
    }

    private void emitState(String modelId, String state, int percent, long downloaded, long total, String error) {
        this.activeModelId = modelId == null ? "" : modelId;
        this.currentState = state == null ? "idle" : state;
        this.currentPercent = Math.max(0, Math.min(100, percent));
        this.currentDownloadedBytes = Math.max(0L, downloaded);
        this.currentTotalBytes = Math.max(0L, total);
        this.currentError = error == null ? "" : error;
        if (listener != null) {
            listener.onStateChanged(getDownloadStateJson());
        }
    }

    public synchronized boolean startDownload(final String modelId, final boolean wifiOnly) {
        final ModelSpec spec = CATALOG.get(modelId);
        if (spec == null) {
            emitState(modelId, "error", 0, 0, 0, "Unbekanntes Modell: " + modelId);
            return false;
        }
        if (isModelInstalled(modelId)) {
            emitState(modelId, "completed", 100, spec.expectedBytes, spec.expectedBytes, "");
            return true;
        }
        if (running.get()) {
            return false;
        }
        if (wifiOnly && !isOnWifi()) {
            emitState(modelId, "error", 0, 0, spec.expectedBytes, "Download nur über WLAN erlaubt. Bitte mit WLAN verbinden.");
            return false;
        }

        File partFile = getPartFile(modelId);
        long existingBytes = (partFile != null && partFile.isFile()) ? partFile.length() : 0L;
        if (existingBytes > spec.expectedBytes) {
            //noinspection ResultOfMethodCallIgnored
            partFile.delete();
            existingBytes = 0L;
        }

        long remainingBytes = Math.max(0L, spec.expectedBytes - existingBytes);
        long availableBytes = getAvailableStorageBytes();
        if (availableBytes < remainingBytes + REQUIRED_FREE_MARGIN_BYTES) {
            double neededGb = (remainingBytes + REQUIRED_FREE_MARGIN_BYTES) / (1024.0 * 1024.0 * 1024.0);
            emitState(modelId, "error", 0, existingBytes, spec.expectedBytes,
                String.format(Locale.GERMANY, "Nicht genügend Speicherplatz (benötigt ca. %.1f GB frei).", neededGb));
            return false;
        }

        pauseRequested.set(false);
        cancelRequested.set(false);
        running.set(true);
        final long startOffset = existingBytes;
        int initPct = spec.expectedBytes > 0 ? (int) ((startOffset * 100L) / spec.expectedBytes) : 0;
        emitState(modelId, "downloading", initPct, startOffset, spec.expectedBytes, "");

        executor.execute(() -> runDownloadTask(spec, wifiOnly));
        return true;
    }

    public void pauseDownload() {
        pauseRequested.set(true);
    }

    public void cancelDownload() {
        cancelRequested.set(true);
        pauseRequested.set(true);
        if (!running.get() && !activeModelId.isEmpty()) {
            File part = getPartFile(activeModelId);
            if (part != null && part.exists()) {
                //noinspection ResultOfMethodCallIgnored
                part.delete();
            }
            emitState("", "idle", 0, 0, 0, "");
        }
    }

    public boolean deleteModel(String modelId) {
        if (modelId == null || !CATALOG.containsKey(modelId)) return false;
        if (running.get() && modelId.equals(activeModelId)) {
            cancelRequested.set(true);
            pauseRequested.set(true);
        }
        boolean deletedAny = false;
        File finalFile = getModelFile(modelId);
        if (finalFile != null && finalFile.exists()) {
            deletedAny = finalFile.delete() || deletedAny;
        }
        File partFile = getPartFile(modelId);
        if (partFile != null && partFile.exists()) {
            deletedAny = partFile.delete() || deletedAny;
        }
        if (modelId.equals(activeModelId) || !running.get()) {
            emitState("", "idle", 0, 0, 0, "");
        }
        return deletedAny;
    }

    private void runDownloadTask(ModelSpec spec, boolean wifiOnly) {
        HttpURLConnection conn = null;
        File partFile = getPartFile(spec.id);
        File finalFile = getModelFile(spec.id);
        try {
            long existing = (partFile != null && partFile.isFile()) ? partFile.length() : 0L;
            if (existing < spec.expectedBytes) {
                URL url = new URL(spec.url);
                conn = (HttpURLConnection) url.openConnection();
                conn.setInstanceFollowRedirects(true);
                conn.setConnectTimeout(20000);
                conn.setReadTimeout(30000);
                conn.setRequestProperty("User-Agent", "LernSchatz-Android/1.0");
                if (existing > 0L) {
                    conn.setRequestProperty("Range", "bytes=" + existing + "-");
                }

                int code = conn.getResponseCode();
                if (code == HttpURLConnection.HTTP_OK) {
                    existing = 0L;
                } else if (code != HttpURLConnection.HTTP_PARTIAL) {
                    throw new IllegalStateException("HTTP-Fehler beim Laden: " + code);
                }

                long downloaded = existing;
                long lastEmitMs = System.currentTimeMillis();
                int lastPct = -1;

                try (InputStream in = new BufferedInputStream(conn.getInputStream(), 65536);
                     RandomAccessFile raf = new RandomAccessFile(partFile, "rw")) {
                    if (existing == 0L) {
                        raf.setLength(0L);
                    } else {
                        raf.seek(existing);
                    }
                    byte[] buf = new byte[65536];
                    int read;
                    while ((read = in.read(buf)) != -1) {
                        if (cancelRequested.get()) {
                            raf.close();
                            if (partFile.exists()) {
                                //noinspection ResultOfMethodCallIgnored
                                partFile.delete();
                            }
                            emitState("", "idle", 0, 0, 0, "");
                            return;
                        }
                        if (pauseRequested.get()) {
                            int pct = (int) ((downloaded * 100L) / Math.max(1L, spec.expectedBytes));
                            emitState(spec.id, "paused", pct, downloaded, spec.expectedBytes, "");
                            return;
                        }
                        if (wifiOnly && !isOnWifi()) {
                            int pct = (int) ((downloaded * 100L) / Math.max(1L, spec.expectedBytes));
                            emitState(spec.id, "paused", pct, downloaded, spec.expectedBytes, "WLAN unterbrochen – Download pausiert.");
                            return;
                        }
                        raf.write(buf, 0, read);
                        downloaded += read;
                        int pct = (int) ((downloaded * 100L) / Math.max(1L, spec.expectedBytes));
                        long now = System.currentTimeMillis();
                        if (pct != lastPct || (now - lastEmitMs) >= 500L) {
                            lastPct = pct;
                            lastEmitMs = now;
                            emitState(spec.id, "downloading", pct, downloaded, spec.expectedBytes, "");
                        }
                    }
                }
            }

            if (cancelRequested.get()) {
                if (partFile != null && partFile.exists()) {
                    //noinspection ResultOfMethodCallIgnored
                    partFile.delete();
                }
                emitState("", "idle", 0, 0, 0, "");
                return;
            }

            // Streaming SHA-256 verification
            emitState(spec.id, "verifying", 99, spec.expectedBytes, spec.expectedBytes, "");
            String actualHash = computeSha256(partFile);
            if (!spec.sha256.equalsIgnoreCase(actualHash)) {
                Log.e(TAG, "SHA-256 mismatch for " + spec.id + ": expected=" + spec.sha256 + " actual=" + actualHash);
                if (partFile != null && partFile.exists()) {
                    //noinspection ResultOfMethodCallIgnored
                    partFile.delete();
                }
                emitState(spec.id, "error", 0, 0, spec.expectedBytes, "SHA-256-Prüfsumme ungültig. Datei wurde sicherheitshalber gelöscht.");
                return;
            }

            if (finalFile.exists()) {
                //noinspection ResultOfMethodCallIgnored
                finalFile.delete();
            }
            if (!partFile.renameTo(finalFile)) {
                throw new IllegalStateException("Konnte verifizierte Modelldatei nicht speichern.");
            }
            emitState(spec.id, "completed", 100, finalFile.length(), spec.expectedBytes, "");
        } catch (Throwable t) {
            Log.e(TAG, "Model download failed for " + spec.id, t);
            long cur = (partFile != null && partFile.isFile()) ? partFile.length() : 0L;
            int pct = (int) ((cur * 100L) / Math.max(1L, spec.expectedBytes));
            emitState(spec.id, "error", pct, cur, spec.expectedBytes, t.getMessage() != null ? t.getMessage() : "Download fehlgeschlagen");
        } finally {
            if (conn != null) conn.disconnect();
            running.set(false);
        }
    }

    private static String computeSha256(File file) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        byte[] buf = new byte[131072];
        try (InputStream in = new BufferedInputStream(new FileInputStream(file), 131072)) {
            int r;
            while ((r = in.read(buf)) != -1) {
                digest.update(buf, 0, r);
            }
        }
        byte[] hash = digest.digest();
        StringBuilder sb = new StringBuilder(hash.length * 2);
        for (byte b : hash) {
            sb.append(String.format(Locale.ROOT, "%02x", b));
        }
        return sb.toString();
    }

    public void destroy() {
        pauseRequested.set(true);
        executor.shutdownNow();
    }
}
