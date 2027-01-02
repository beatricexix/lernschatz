package com.lernschatz.app;

import android.app.Activity;
import android.app.ActivityManager;
import android.content.Context;
import android.os.Build;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;


import org.json.JSONObject;

import java.io.File;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

/**
 * Isolated Hybrid Offline AI Bridge for LernSchatz (window.LernSchatzOfflineAI).
 *
 * Priority 0: Gemini Nano via ML Kit GenAI Prompt API / AICore (0 MB download, guarded API >= 26)
 * Priority 1: Google Gemma 4 E4B / E2B via LiteRT-LM Android (optional Wi-Fi download, SHA-256 verified)
 * Fallback:   Graceful deterministic mode (ML Kit OCR + verified Wissen) with zero crashes and 0 MB model bloat.
 *
 * Privacy & School Accuracy:
 * - 100% local on-device inference (no external servers, no child photo storage).
 * - Never overrides deterministic math (Abziehverfahren/Ergänzungsverfahren) or der/die/das + Plural rules.
 */
public class OfflineAiBridge {
    private static final String TAG = "LernSchatzOfflineAI";

    private final Activity activity;
    private final WebView webView;
    private final OfflineModelDownloader downloader;
    private final ExecutorService inferenceExecutor = Executors.newSingleThreadExecutor();
    private final ExecutorService probeExecutor = Executors.newSingleThreadExecutor();

    private volatile String aicoreStatus = "UNAVAILABLE";
    private volatile String aicoreModelName = "";

    private final Object engineLock = new Object();
    private AutoCloseable cachedEngine = null;
    private String cachedModelPath = null;

    public OfflineAiBridge(Activity activity, WebView webView) {
        this.activity = activity;
        this.webView = webView;
        this.downloader = new OfflineModelDownloader(activity, this::onDownloadStateChanged);
        probeAiCoreAsync();
    }

    private void onDownloadStateChanged(JSONObject stateJson) {
        try {
            JSONObject evt = new JSONObject();
            evt.put("type", "download");
            evt.put("downloadState", stateJson);
            evt.put("installedModels", downloader != null ? downloader.getInstalledModelsJson() : new org.json.JSONArray());
            evt.put("freeStorageGb", getFreeStorageGb());
            pushEvent(evt);
        } catch (Exception ignored) {}
    }

    private double getTotalRamGb() {
        try {
            ActivityManager am = (ActivityManager) activity.getSystemService(Context.ACTIVITY_SERVICE);
            if (am == null) return 0.0;
            ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
            am.getMemoryInfo(mi);
            return Math.round((mi.totalMem / (1024.0 * 1024.0 * 1024.0)) * 10.0) / 10.0;
        } catch (Throwable t) {
            return 0.0;
        }
    }

    private double getFreeStorageGb() {
        long bytes = downloader.getAvailableStorageBytes();
        return Math.round((bytes / (1024.0 * 1024.0 * 1024.0)) * 10.0) / 10.0;
    }

    private String computeRecommendedTier(double totalRamGb, long freeBytes) {
        if ("AVAILABLE".equals(aicoreStatus) || "DOWNLOADABLE".equals(aicoreStatus)) {
            return "aicore";
        }
        OfflineModelDownloader.ModelSpec e4b = OfflineModelDownloader.CATALOG.get(OfflineModelDownloader.MODEL_GEMMA4_E4B);
        OfflineModelDownloader.ModelSpec e2b = OfflineModelDownloader.CATALOG.get(OfflineModelDownloader.MODEL_GEMMA4_E2B);
        boolean hasE4b = downloader.isModelInstalled(OfflineModelDownloader.MODEL_GEMMA4_E4B);
        boolean hasE2b = downloader.isModelInstalled(OfflineModelDownloader.MODEL_GEMMA4_E2B);

        if (totalRamGb >= 11.5) {
            if (hasE4b || (e4b != null && freeBytes >= e4b.expectedBytes + OfflineModelDownloader.REQUIRED_FREE_MARGIN_BYTES)) {
                return "flagship_e4b";
            }
        }
        if (totalRamGb >= 5.5) {
            if (hasE2b || (e2b != null && freeBytes >= e2b.expectedBytes + OfflineModelDownloader.REQUIRED_FREE_MARGIN_BYTES)) {
                return "midrange_e2b";
            }
        }
        return "lightweight_ocr_only";
    }

    private void probeAiCoreAsync() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            aicoreStatus = "UNAVAILABLE";
            return;
        }
        probeExecutor.execute(() -> {
            try {
                String[] res = AiCoreHelper.checkStatus();
                aicoreStatus = res[0];
                aicoreModelName = res[1];
                JSONObject evt = new JSONObject();
                evt.put("type", "aicore");
                evt.put("aicoreStatus", aicoreStatus);
                evt.put("aicoreModelName", aicoreModelName);
                pushEvent(evt);
            } catch (Throwable t) {
                Log.d(TAG, "AICore unavailable on this device: " + t.getMessage());
                aicoreStatus = "UNAVAILABLE";
            }
        });
    }

    @JavascriptInterface
    public String getDeviceStatus() {
        JSONObject out = new JSONObject();
        try {
            double ramGb = getTotalRamGb();
            long freeBytes = downloader.getAvailableStorageBytes();
            double freeGb = Math.round((freeBytes / (1024.0 * 1024.0 * 1024.0)) * 10.0) / 10.0;
            String tier = computeRecommendedTier(ramGb, freeBytes);
            boolean ready = "AVAILABLE".equals(aicoreStatus)
                || downloader.isModelInstalled(OfflineModelDownloader.MODEL_GEMMA4_E4B)
                || downloader.isModelInstalled(OfflineModelDownloader.MODEL_GEMMA4_E2B);

            out.put("ok", true);
            out.put("totalRamGb", ramGb);
            out.put("freeStorageGb", freeGb);
            out.put("isWifi", downloader.isOnWifi());
            out.put("aicoreStatus", aicoreStatus);
            out.put("aicoreModelName", aicoreModelName);
            out.put("recommendedTier", tier);
            out.put("ready", ready);
            out.put("installedModels", downloader.getInstalledModelsJson());
            out.put("catalog", downloader.getCatalogJson());
            out.put("downloadState", downloader.getDownloadStateJson());
        } catch (Exception e) {
            Log.e(TAG, "getDeviceStatus error", e);
        }
        return out.toString();
    }

    @JavascriptInterface
    public void refreshAiCoreStatus() {
        probeAiCoreAsync();
    }

    @JavascriptInterface
    public boolean startDownload(String modelId, boolean wifiOnly) {
        return downloader.startDownload(modelId, wifiOnly);
    }

    @JavascriptInterface
    public void pauseDownload() {
        downloader.pauseDownload();
    }

    @JavascriptInterface
    public void cancelDownload() {
        downloader.cancelDownload();
    }

    @JavascriptInterface
    public boolean deleteModel(String modelId) {
        synchronized (engineLock) {
            File target = downloader.getModelFile(modelId);
            if (cachedEngine != null && target != null && target.getAbsolutePath().equals(cachedModelPath)) {
                closeCachedEngineLocked();
            }
        }
        boolean deleted = downloader.deleteModel(modelId);
        try {
            JSONObject evt = new JSONObject();
            evt.put("type", "deleted");
            evt.put("modelId", modelId);
            evt.put("deleted", deleted);
            evt.put("installedModels", downloader.getInstalledModelsJson());
            evt.put("freeStorageGb", getFreeStorageGb());
            pushEvent(evt);
        } catch (Exception ignored) {}
        return deleted;
    }

    @JavascriptInterface
    public void generateLocalExplanation(final String reqId, final String requestJson) {
        inferenceExecutor.execute(() -> {
            JSONObject result = new JSONObject();
            try {
                JSONObject req = new JSONObject(requestJson == null ? "{}" : requestJson);
                String mode = req.optString("mode", "parent_explain");
                String lang = req.optString("lang", "de").toLowerCase(Locale.ROOT);
                String subject = req.optString("subject", "");
                String grade = req.optString("grade", "");
                String topic = req.optString("topic", "");
                String ocrText = req.optString("ocrText", "");
                String deterministicHint = req.optString("deterministicHint", "");

                String systemPrompt = buildSystemGuardrail(lang);
                String userPrompt = buildUserPrompt(mode, lang, subject, grade, topic, ocrText, deterministicHint);

                // Priority 0: Gemini Nano via ML Kit GenAI / AICore (API >= 26)
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && "AVAILABLE".equals(aicoreStatus)) {
                    try {
                        String text = AiCoreHelper.generateText(systemPrompt, userPrompt);
                        if (text != null && !text.trim().isEmpty()) {
                            result.put("ok", true);
                            result.put("engine", "aicore_gemini_nano");
                            result.put("text", text.trim());
                            pushResult(reqId, result);
                            return;
                        }
                    } catch (Throwable t) {
                        Log.w(TAG, "AICore inference failed, falling back to LiteRT-LM", t);
                    }
                }

                // Priority 1: LiteRT-LM local Gemma 4 model (E4B preferred if installed, else E2B)
                File modelFile = null;
                String usedModelId = null;
                if (downloader.isModelInstalled(OfflineModelDownloader.MODEL_GEMMA4_E4B)) {
                    modelFile = downloader.getModelFile(OfflineModelDownloader.MODEL_GEMMA4_E4B);
                    usedModelId = OfflineModelDownloader.MODEL_GEMMA4_E4B;
                } else if (downloader.isModelInstalled(OfflineModelDownloader.MODEL_GEMMA4_E2B)) {
                    modelFile = downloader.getModelFile(OfflineModelDownloader.MODEL_GEMMA4_E2B);
                    usedModelId = OfflineModelDownloader.MODEL_GEMMA4_E2B;
                }

                if (modelFile != null && modelFile.isFile()) {
                    String text = runLiteRtLm(modelFile, systemPrompt, userPrompt);
                    if (text != null && !text.trim().isEmpty()) {
                        result.put("ok", true);
                        result.put("engine", "litertlm_" + usedModelId);
                        result.put("text", text.trim());
                        pushResult(reqId, result);
                        return;
                    }
                }

                // Graceful fallback when no model is installed/ready
                result.put("ok", false);
                result.put("fallback", "deterministic");
                result.put("engine", "none");
                pushResult(reqId, result);
            } catch (Throwable t) {
                Log.e(TAG, "generateLocalExplanation failed", t);
                try {
                    result.put("ok", false);
                    result.put("fallback", "deterministic");
                    result.put("error", t.getMessage() != null ? t.getMessage() : "Lokale KI nicht verfügbar");
                } catch (Exception ignored) {}
                pushResult(reqId, result);
            }
        });
    }

    private static String buildSystemGuardrail(String lang) {
        String targetLang;
        switch (lang) {
            case "ro": targetLang = "Rumänisch (Română)"; break;
            case "en": targetLang = "Englisch (English)"; break;
            case "tr": targetLang = "Türkisch (Türkçe)"; break;
            default: targetLang = "einfaches Deutsch"; break;
        }
        return "Du bist der lokale, DSGVO-sichere Eltern-Assistent der deutschen Grundschul-App LernSchatz (Klassen 1 bis 4, alle 16 Bundesländer). "
            + "Antworte freundlich, kurz (max. 4-5 Sätze oder 3 kurze Schritte) in " + targetLang + ". "
            + "WICHTIGE REGELN: "
            + "1) Erfinde oder ändere NIEMALS Rechenergebnisse, Rechenwege (Abziehverfahren mit Entbündeln / Ergänzungsverfahren mit Erweitern) oder deutsche Artikel (der/die/das + Plural) aus dem vorgegebenen geprüften Hinweis. "
            + "2) Formuliere nur den geprüften Hinweis oder den erkannten Foto-Hilfe-Text liebevoll und verständlich für Eltern um. "
            + "3) Übungsaufgaben für das Kind bleiben immer auf Deutsch.";
    }

    private static String buildUserPrompt(String mode, String lang, String subject, String grade, String topic, String ocrText, String deterministicHint) {
        StringBuilder sb = new StringBuilder();
        if ("foto_hilfe".equals(mode)) {
            sb.append("Modus: Foto-Hilfe (lokale OCR-Auswertung für Eltern).\n");
            if (!ocrText.isEmpty()) sb.append("Erkannter Text: ").append(ocrText.substring(0, Math.min(ocrText.length(), 600))).append("\n");
            if (!deterministicHint.isEmpty()) sb.append("Geprüfter LernSchatz-Hinweis (verbindlich): ").append(deterministicHint).append("\n");
            sb.append("Erkläre den Eltern in 3 kurzen, ermutigenden Schritten, wie sie dem Kind bei dieser Aufgabe helfen können.");
        } else {
            sb.append("Modus: Eltern-Erklärung.\n");
            if (!subject.isEmpty()) sb.append("Fach: ").append(subject).append("\n");
            if (!grade.isEmpty()) sb.append("Klasse: ").append(grade).append("\n");
            if (!topic.isEmpty()) sb.append("Thema: ").append(topic).append("\n");
            if (!deterministicHint.isEmpty()) sb.append("Geprüfter LernSchatz-Inhalt (verbindlich): ").append(deterministicHint).append("\n");
            sb.append("Gib eine kurze, alltagsnahe Erklärung und einen liebevollen Übungstipp für Zuhause.");
        }
        return sb.toString();
    }

    private String runLiteRtLm(File modelFile, String systemPrompt, String userPrompt) throws Exception {
        synchronized (engineLock) {
            String path = modelFile.getAbsolutePath();
            Class<?> backendCls = Class.forName("com.google.ai.edge.litertlm.Backend");
            Class<?> engineCfgCls = Class.forName("com.google.ai.edge.litertlm.EngineConfig");
            Class<?> engineCls = Class.forName("com.google.ai.edge.litertlm.Engine");
            Class<?> contentsCls = Class.forName("com.google.ai.edge.litertlm.Contents");
            Class<?> convCfgCls = Class.forName("com.google.ai.edge.litertlm.ConversationConfig");
            Class<?> textContentCls = Class.forName("com.google.ai.edge.litertlm.Content$Text");

            if (cachedEngine == null || !path.equals(cachedModelPath)) {
                closeCachedEngineLocked();
                String cacheDir = new File(activity.getCacheDir(), "litertlm-cache").getAbsolutePath();
                java.lang.reflect.Constructor<?> cfgCtor = engineCfgCls.getConstructor(
                    String.class, backendCls, backendCls, backendCls,
                    Integer.class, Integer.class, String.class,
                    Class.forName("com.google.ai.edge.litertlm.ActivationDataType"),
                    Class.forName("com.google.ai.edge.litertlm.SpeculativeDecodingConfig")
                );
                java.lang.reflect.Constructor<?> engCtor = engineCls.getConstructor(engineCfgCls);
                java.lang.reflect.Method initMethod = engineCls.getMethod("initialize");

                AutoCloseable eng = null;
                try {
                    Object gpu = Class.forName("com.google.ai.edge.litertlm.Backend$GPU").getConstructor().newInstance();
                    Object gpuCfg = cfgCtor.newInstance(path, gpu, null, null, 2048, null, cacheDir, null, null);
                    eng = (AutoCloseable) engCtor.newInstance(gpuCfg);
                    initMethod.invoke(eng);
                } catch (Throwable gpuErr) {
                    Log.w(TAG, "LiteRT-LM GPU init failed, falling back to CPU: " + gpuErr.getMessage());
                    if (eng != null) {
                        try { eng.close(); } catch (Throwable ignored) {}
                    }
                    Object cpu = Class.forName("com.google.ai.edge.litertlm.Backend$CPU").getConstructor().newInstance();
                    Object cpuCfg = cfgCtor.newInstance(path, cpu, null, null, 2048, null, cacheDir, null, null);
                    eng = (AutoCloseable) engCtor.newInstance(cpuCfg);
                    initMethod.invoke(eng);
                }
                cachedEngine = eng;
                cachedModelPath = path;
            }

            Object companion = contentsCls.getField("Companion").get(null);
            java.lang.reflect.Method ofStr = companion.getClass().getMethod("of", String.class);
            Object sysContents = ofStr.invoke(companion, systemPrompt);
            Object userContents = ofStr.invoke(companion, userPrompt);

            Object convCfg = convCfgCls.getConstructor(contentsCls).newInstance(sysContents);
            java.lang.reflect.Method createConv = engineCls.getMethod("createConversation", convCfgCls);
            try (AutoCloseable conv = (AutoCloseable) createConv.invoke(cachedEngine, convCfg)) {
                java.lang.reflect.Method sendMsg = null;
                for (java.lang.reflect.Method m : conv.getClass().getMethods()) {
                    if ("sendMessage".equals(m.getName()) && m.getParameterCount() == 9
                            && m.getParameterTypes()[0].equals(contentsCls)) {
                        sendMsg = m;
                        break;
                    }
                }
                if (sendMsg == null) throw new NoSuchMethodException("Conversation.sendMessage(Contents,...) not found");
                Object reply = sendMsg.invoke(conv, userContents, Collections.emptyMap(), null, null, null, null, null, null, null);
                if (reply == null) return "";
                Object replyContents = reply.getClass().getMethod("getContents").invoke(reply);
                if (replyContents == null) return "";
                List<?> parts = (List<?>) replyContents.getClass().getMethod("getContents").invoke(replyContents);
                StringBuilder out = new StringBuilder();
                if (parts != null) {
                    java.lang.reflect.Method getText = textContentCls.getMethod("getText");
                    for (Object c : parts) {
                        if (textContentCls.isInstance(c)) {
                            Object txt = getText.invoke(c);
                            if (txt != null) out.append(txt.toString());
                        }
                    }
                }
                return out.toString();
            }
        }
    }

    private void closeCachedEngineLocked() {
        if (cachedEngine != null) {
            try {
                cachedEngine.close();
            } catch (Throwable ignored) {}
            cachedEngine = null;
            cachedModelPath = null;
        }
    }

    private void pushEvent(JSONObject payload) {
        final String js = "window.__onOfflineAiEvent && window.__onOfflineAiEvent(" + payload.toString() + ");";
        activity.runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript(js, null);
            }
        });
    }

    private void pushResult(String reqId, JSONObject payload) {
        final String js = "window.__onOfflineAiResult && window.__onOfflineAiResult(" + JSONObject.quote(reqId) + ", " + payload.toString() + ");";
        activity.runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript(js, null);
            }
        });
    }

    public void destroy() {
        downloader.destroy();
        probeExecutor.shutdownNow();
        inferenceExecutor.shutdownNow();
        synchronized (engineLock) {
            closeCachedEngineLocked();
        }
    }

    /**
     * Separate inner class so API 24/25 devices never load ML Kit GenAI Prompt classes.
     */
    private static final class AiCoreHelper {
        static String[] checkStatus() throws Exception {
            com.google.mlkit.genai.prompt.java.GenerativeModelFutures client =
                com.google.mlkit.genai.prompt.java.GenerativeModelFutures.Companion.from(
                    com.google.mlkit.genai.prompt.Generation.INSTANCE.getClient()
                );
            Integer st = client.checkStatus().get(6, TimeUnit.SECONDS);
            int statusVal = st != null ? st : com.google.mlkit.genai.common.FeatureStatus.UNAVAILABLE;
            String label;
            if (statusVal == com.google.mlkit.genai.common.FeatureStatus.AVAILABLE) {
                label = "AVAILABLE";
            } else if (statusVal == com.google.mlkit.genai.common.FeatureStatus.DOWNLOADABLE) {
                label = "DOWNLOADABLE";
            } else if (statusVal == com.google.mlkit.genai.common.FeatureStatus.DOWNLOADING) {
                label = "DOWNLOADING";
            } else {
                label = "UNAVAILABLE";
            }
            String modelName = "";
            if ("AVAILABLE".equals(label)) {
                try {
                    String n = client.getBaseModelName().get(4, TimeUnit.SECONDS);
                    if (n != null) modelName = n;
                } catch (Throwable ignored) {}
            }
            return new String[]{ label, modelName };
        }

        static String generateText(String systemPrompt, String userPrompt) throws Exception {
            com.google.mlkit.genai.prompt.java.GenerativeModelFutures client =
                com.google.mlkit.genai.prompt.java.GenerativeModelFutures.Companion.from(
                    com.google.mlkit.genai.prompt.Generation.INSTANCE.getClient()
                );
            String combined = systemPrompt + "\n\n" + userPrompt;
            com.google.mlkit.genai.prompt.GenerateContentRequest.Builder builder =
                new com.google.mlkit.genai.prompt.GenerateContentRequest.Builder(
                    new com.google.mlkit.genai.prompt.TextPart(combined)
                );
            builder.setTemperature(0.3f);
            builder.setMaxOutputTokens(384);
            com.google.mlkit.genai.prompt.GenerateContentResponse resp =
                client.generateContent(builder.build()).get(30, TimeUnit.SECONDS);
            if (resp == null || resp.getCandidates() == null || resp.getCandidates().isEmpty()) {
                return "";
            }
            String text = resp.getCandidates().get(0).getText();
            return text != null ? text : "";
        }
    }
}
