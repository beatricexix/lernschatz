package com.lernschatz.app;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.PickVisualMediaRequest;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;

import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;
import com.google.mlkit.nl.languageid.LanguageIdentification;
import com.google.mlkit.nl.languageid.LanguageIdentifier;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;

/**
 * 100% offline on-device OCR bridge using Google ML Kit Text Recognition v2 (16.0.1).
 * Exposed to WebView as window.LernSchatzScanner.
 *   captureAndScan() -> opens Android camera (with runtime CAMERA permission), runs ML Kit OCR
 *   pickAndScan()    -> opens Android Photo Picker / gallery, runs ML Kit OCR
 * Results are delivered asynchronously to window.__lsScanNativeResult(payload).
 */
public class ScannerBridge {
    private static final String TAG = "LernSchatzScanner";
    private static final String ENGINE = "mlkit-v2-16.0.1";

    private final MainActivity activity;
    private final TextRecognizer recognizer;
    private final LanguageIdentifier languageIdentifier;
    private final ActivityResultLauncher<String> cameraPermLauncher;
    private final ActivityResultLauncher<Uri> takePictureLauncher;
    private final ActivityResultLauncher<PickVisualMediaRequest> pickMediaLauncher;
    private final ActivityResultLauncher<String> getContentLauncher;

    private volatile boolean destroyed = false;
    private File pendingPhotoFile = null;
    private Uri pendingPhotoUri = null;

    public ScannerBridge(MainActivity activity) {
        this.activity = activity;
        this.recognizer = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
        this.languageIdentifier = LanguageIdentification.getClient();

        this.cameraPermLauncher = activity.registerForActivityResult(
            new ActivityResultContracts.RequestPermission(),
            granted -> {
                if (granted) {
                    launchCameraInternal();
                } else {
                    deliverError("camera", "permission_denied", "Camera permission denied");
                }
            }
        );

        this.takePictureLauncher = activity.registerForActivityResult(
            new ActivityResultContracts.TakePicture(),
            success -> {
                Uri uri = pendingPhotoUri;
                File file = pendingPhotoFile;
                pendingPhotoUri = null;
                pendingPhotoFile = null;
                if (Boolean.TRUE.equals(success) && uri != null) {
                    runOcrOnUri(uri, "camera", file);
                } else {
                    deleteQuietly(file);
                    deliverCancelled("camera");
                }
            }
        );

        this.pickMediaLauncher = activity.registerForActivityResult(
            new ActivityResultContracts.PickVisualMedia(),
            uri -> {
                if (uri != null) {
                    runOcrOnUri(uri, "gallery", null);
                } else {
                    deliverCancelled("gallery");
                }
            }
        );

        this.getContentLauncher = activity.registerForActivityResult(
            new ActivityResultContracts.GetContent(),
            uri -> {
                if (uri != null) {
                    runOcrOnUri(uri, "gallery", null);
                } else {
                    deliverCancelled("gallery");
                }
            }
        );
    }

    @JavascriptInterface
    public boolean isAvailable() {
        return !destroyed;
    }

    @JavascriptInterface
    public String getEngineInfo() {
        return "Google ML Kit Text Recognition v2 (16.0.1, 100% offline)";
    }

    @JavascriptInterface
    public void captureAndScan() {
        if (destroyed) return;
        activity.runOnUiThread(() -> {
            if (destroyed) return;
            if (ContextCompat.checkSelfPermission(activity, Manifest.permission.CAMERA)
                == PackageManager.PERMISSION_GRANTED) {
                launchCameraInternal();
            } else {
                cameraPermLauncher.launch(Manifest.permission.CAMERA);
            }
        });
    }

    @JavascriptInterface
    public void pickAndScan() {
        if (destroyed) return;
        activity.runOnUiThread(() -> {
            if (destroyed) return;
            try {
                if (ActivityResultContracts.PickVisualMedia.isPhotoPickerAvailable(activity)) {
                    pickMediaLauncher.launch(new PickVisualMediaRequest.Builder()
                        .setMediaType(ActivityResultContracts.PickVisualMedia.ImageOnly.INSTANCE)
                        .build());
                } else {
                    getContentLauncher.launch("image/*");
                }
            } catch (Exception e) {
                Log.w(TAG, "Photo picker fallback to GetContent", e);
                try {
                    getContentLauncher.launch("image/*");
                } catch (Exception e2) {
                    deliverError("gallery", "picker_failed", e2.getMessage());
                }
            }
        });
    }

    private void launchCameraInternal() {
        try {
            File scanDir = new File(activity.getCacheDir(), "scans");
            if (!scanDir.exists() && !scanDir.mkdirs()) {
                deliverError("camera", "io_error", "Could not create scan cache directory");
                return;
            }
            // Clean up any stale temp captures
            File[] old = scanDir.listFiles();
            if (old != null) {
                long cutoff = System.currentTimeMillis() - 600_000L;
                for (File f : old) {
                    if (f.lastModified() < cutoff) deleteQuietly(f);
                }
            }
            File photoFile = new File(scanDir, "scan_" + System.currentTimeMillis() + ".jpg");
            Uri photoUri = FileProvider.getUriForFile(
                activity,
                activity.getPackageName() + ".fileprovider",
                photoFile
            );
            pendingPhotoFile = photoFile;
            pendingPhotoUri = photoUri;
            takePictureLauncher.launch(photoUri);
        } catch (Exception e) {
            Log.e(TAG, "launchCameraInternal failed", e);
            deleteQuietly(pendingPhotoFile);
            pendingPhotoFile = null;
            pendingPhotoUri = null;
            deliverError("camera", "camera_failed", e.getMessage());
        }
    }

    private void runOcrOnUri(Uri uri, String source, File cleanupFile) {
        if (destroyed) {
            deleteQuietly(cleanupFile);
            return;
        }
        try {
            // InputImage.fromFilePath automatically handles EXIF orientation rotation
            InputImage image = InputImage.fromFilePath(activity, uri);
            recognizer.process(image)
                .addOnSuccessListener(visionText -> {
                    deleteQuietly(cleanupFile);
                    try {
                        JSONObject payload = new JSONObject();
                        payload.put("ok", true);
                        payload.put("source", source);
                        payload.put("engine", ENGINE);
                        payload.put("text", visionText.getText() != null ? visionText.getText() : "");
                        JSONArray blocksArr = new JSONArray();
                        for (Text.TextBlock block : visionText.getTextBlocks()) {
                            JSONObject bObj = new JSONObject();
                            bObj.put("text", block.getText());
                            JSONArray linesArr = new JSONArray();
                            for (Text.Line line : block.getLines()) {
                                linesArr.put(line.getText());
                            }
                            bObj.put("lines", linesArr);
                            blocksArr.put(bObj);
                        }
                        payload.put("blocks", blocksArr);
                        identifyLanguageThenDeliver(payload, visionText.getText());
                    } catch (Exception e) {
                        deliverError(source, "json_error", e.getMessage());
                    }
                })
                .addOnFailureListener(e -> {
                    deleteQuietly(cleanupFile);
                    Log.e(TAG, "ML Kit OCR failed", e);
                    deliverError(source, "ocr_failed", e.getMessage());
                });
        } catch (Exception e) {
            deleteQuietly(cleanupFile);
            Log.e(TAG, "InputImage.fromFilePath failed", e);
            deliverError(source, "image_load_failed", e.getMessage());
        }
    }


    private void identifyLanguageThenDeliver(JSONObject payload, String text) {
        final String src = text == null ? "" : text.trim();
        if (src.isEmpty() || languageIdentifier == null) {
            try { payload.put("detectedLang", "und"); } catch (Exception ignored) {}
            deliverToJs(payload);
            return;
        }
        try {
            languageIdentifier.identifyLanguage(src)
                .addOnSuccessListener(lang -> {
                    try {
                        payload.put("detectedLang", (lang == null || lang.isEmpty()) ? "und" : lang);
                    } catch (Exception ignored) {}
                    deliverToJs(payload);
                })
                .addOnFailureListener(e -> {
                    Log.w(TAG, "Language identification failed", e);
                    try { payload.put("detectedLang", "und"); } catch (Exception ignored) {}
                    deliverToJs(payload);
                });
        } catch (Exception e) {
            Log.w(TAG, "Language identification threw", e);
            try { payload.put("detectedLang", "und"); } catch (Exception ignored) {}
            deliverToJs(payload);
        }
    }
    private void deliverCancelled(String source) {
        try {
            JSONObject payload = new JSONObject();
            payload.put("ok", false);
            payload.put("cancelled", true);
            payload.put("source", source);
            payload.put("engine", ENGINE);
            deliverToJs(payload);
        } catch (Exception ignored) {}
    }

    private void deliverError(String source, String code, String message) {
        try {
            JSONObject payload = new JSONObject();
            payload.put("ok", false);
            payload.put("cancelled", false);
            payload.put("source", source);
            payload.put("engine", ENGINE);
            payload.put("code", code != null ? code : "error");
            payload.put("error", message != null ? message : "Unknown error");
            deliverToJs(payload);
        } catch (Exception ignored) {}
    }

    private void deliverToJs(JSONObject payload) {
        if (destroyed) return;
        final String js = "window.__lsScanNativeResult&&window.__lsScanNativeResult(" + payload.toString() + ");";
        activity.runOnUiThread(() -> {
            if (destroyed || activity.getBridge() == null) return;
            WebView wv = activity.getBridge().getWebView();
            if (wv != null) {
                wv.evaluateJavascript(js, null);
            }
        });
    }

    private static void deleteQuietly(File f) {
        if (f != null && f.exists()) {
            try { f.delete(); } catch (Exception ignored) {}
        }
    }

    public void destroy() {
        destroyed = true;
        deleteQuietly(pendingPhotoFile);
        pendingPhotoFile = null;
        pendingPhotoUri = null;
        try { recognizer.close(); } catch (Exception ignored) {}
        try { if (languageIdentifier != null) languageIdentifier.close(); } catch (Exception ignored) {}
    }
}
