package com.lernschatz.app;

import android.content.Context;
import android.media.AudioAttributes;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Log;
import android.webkit.JavascriptInterface;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * Native Android Text-to-Speech bridge for the WebView (window.LernSchatzTTSNative).
 * Android System WebView does not reliably provide window.speechSynthesis, so all
 * "Anhören" / Tap-to-Listen / read-aloud buttons use this bridge on Android.
 */
public class TTSBridge {
    private static final String TAG = "LernSchatzTTS";
    private final Context context;
    private TextToSpeech tts;
    private volatile boolean ready = false;
    private volatile boolean failed = false;
    private volatile boolean speaking = false;
    private volatile int initStatus = -99;
    private int counter = 0;
    private final List<Pending> pending = new ArrayList<>();

    private static class Pending {
        final String text; final String lang; final float rate;
        Pending(String t, String l, float r) { text = t; lang = l; rate = r; }
    }

    public TTSBridge(Context ctx) {
        this.context = ctx.getApplicationContext();
        init();
    }

    private synchronized void init() {
        try {
            tts = new TextToSpeech(context, new TextToSpeech.OnInitListener() {
                @Override
                public void onInit(int status) {
                    initStatus = status;
                    if (status == TextToSpeech.SUCCESS) {
                        ready = true;
                        failed = false;
                        try {
                            tts.setAudioAttributes(new AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_MEDIA)
                                .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                                .build());
                        } catch (Throwable ignored) {}
                        String engine = "";
                        try { engine = tts.getDefaultEngine(); } catch (Throwable ignored) {}
                        Log.d(TAG, "init status=" + status + " (SUCCESS) engine=" + engine);
                        logLanguages();
                        flushPending();
                    } else {
                        failed = true;
                        Log.e(TAG, "init status=" + status + " (ERROR) - no TTS engine?");
                        synchronized (TTSBridge.this) { pending.clear(); }
                    }
                }
            });
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { speaking = true; Log.d(TAG, "onStart " + id); }
                @Override public void onDone(String id) { speaking = false; Log.d(TAG, "onDone " + id); }
                @Override public void onError(String id) { speaking = false; Log.e(TAG, "onError " + id); }
                @Override public void onError(String id, int code) { speaking = false; Log.e(TAG, "onError " + id + " code=" + code); }
                @Override public void onStop(String id, boolean interrupted) { speaking = false; Log.d(TAG, "onStop " + id + " interrupted=" + interrupted); }
            });
        } catch (Throwable t) {
            failed = true;
            Log.e(TAG, "init exception " + t);
        }
    }

    private void logLanguages() {
        try {
            String[] tags = { "en-GB", "en-US", "de-DE" };
            for (String t : tags) {
                int a = tts.isLanguageAvailable(Locale.forLanguageTag(t));
                Log.d(TAG, "language " + t + " availability=" + a);
            }
        } catch (Throwable ignored) {}
    }

    private Locale resolveLocale(String langTag) {
        String tag = (langTag == null || langTag.trim().isEmpty()) ? "de-DE" : langTag.trim().replace('_', '-');
        Locale wanted;
        try { wanted = Locale.forLanguageTag(tag); } catch (Throwable t) { wanted = Locale.GERMANY; }
        String lang = wanted.getLanguage() == null ? "" : wanted.getLanguage().toLowerCase(Locale.ROOT);
        List<Locale> candidates = new ArrayList<>();
        candidates.add(wanted);
        if (lang.equals("en")) { candidates.add(Locale.UK); candidates.add(Locale.US); candidates.add(Locale.ENGLISH); }
        else if (lang.equals("de")) { candidates.add(Locale.GERMANY); candidates.add(Locale.GERMAN); }
        else if (!lang.isEmpty()) { candidates.add(new Locale(lang)); }
        candidates.add(Locale.GERMANY);
        for (Locale c : candidates) {
            try {
                int a = tts.isLanguageAvailable(c);
                if (a >= TextToSpeech.LANG_AVAILABLE) {
                    if (c != wanted) Log.d(TAG, "locale fallback " + tag + " -> " + c.toLanguageTag());
                    return c;
                }
            } catch (Throwable ignored) {}
        }
        // last resort: any installed voice for the same language
        try {
            Set<Voice> voices = tts.getVoices();
            if (voices != null) {
                for (Voice v : voices) {
                    if (v.getLocale() != null && v.getLocale().getLanguage().equalsIgnoreCase(lang) && !v.isNetworkConnectionRequired()) {
                        return v.getLocale();
                    }
                }
            }
        } catch (Throwable ignored) {}
        return lang.equals("en") ? Locale.UK : Locale.GERMANY;
    }

    private synchronized int doSpeak(String text, String langTag, float rate) {
        if (tts == null) return TextToSpeech.ERROR;
        try {
            Locale loc = resolveLocale(langTag);
            int lr = tts.setLanguage(loc);
            float r = rate;
            if (!(r > 0.3f && r < 2.0f)) r = 0.9f;
            tts.setSpeechRate(r);
            tts.setPitch(1.05f);
            String id = "ls-" + (++counter);
            Bundle params = new Bundle();
            int res = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, id);
            speaking = res == TextToSpeech.SUCCESS;
            Log.d(TAG, "speak result=" + (res == TextToSpeech.SUCCESS ? "SUCCESS" : "ERROR(" + res + ")")
                + " lang=" + langTag + " -> " + loc.toLanguageTag() + " setLanguage=" + lr
                + " rate=" + r + " text=\"" + text + "\"");
            return res;
        } catch (Throwable t) {
            Log.e(TAG, "speak exception " + t);
            return TextToSpeech.ERROR;
        }
    }

    private void flushPending() {
        List<Pending> copy;
        synchronized (this) { copy = new ArrayList<>(pending); pending.clear(); }
        // only the latest request matters (QUEUE_FLUSH semantics)
        if (!copy.isEmpty()) {
            Pending p = copy.get(copy.size() - 1);
            Log.d(TAG, "flushing queued speech (" + copy.size() + ")");
            doSpeak(p.text, p.lang, p.rate);
        }
    }

    /** Speak text. Returns 0 (SUCCESS) when started or queued, -1 on error. */
    @JavascriptInterface
    public int speak(String text, String langTag, float rate) {
        if (text == null || text.trim().isEmpty()) return TextToSpeech.ERROR;
        if (text.length() > 3500) text = text.substring(0, 3500);
        if (failed && !ready) {
            // engine may have been installed/enabled meanwhile: retry once
            Log.d(TAG, "retry init");
            failed = false;
            init();
        }
        synchronized (this) {
            if (!ready) {
                pending.clear();
                pending.add(new Pending(text, langTag, rate));
                Log.d(TAG, "queued until init: \"" + text + "\" [" + langTag + "]");
                return TextToSpeech.SUCCESS;
            }
        }
        return doSpeak(text, langTag, rate);
    }

    @JavascriptInterface
    public void stop() {
        synchronized (this) { pending.clear(); }
        try { if (tts != null) tts.stop(); } catch (Throwable ignored) {}
        speaking = false;
    }

    @JavascriptInterface
    public boolean isReady() { return ready; }

    @JavascriptInterface
    public boolean isSpeaking() {
        if (speaking) return true;
        try { return ready && tts != null && tts.isSpeaking(); } catch (Throwable t) { return false; }
    }

    @JavascriptInterface
    public int initStatus() { return initStatus; }

    public synchronized void shutdown() {
        try {
            if (tts != null) { tts.stop(); tts.shutdown(); }
        } catch (Throwable ignored) {}
        tts = null;
        ready = false;
        Log.d(TAG, "shutdown");
    }
}
