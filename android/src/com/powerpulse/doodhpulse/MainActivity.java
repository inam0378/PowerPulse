package com.powerpulse.doodhpulse;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/**
 * DoodhPulse as an Android app. The web app's files are packed inside the APK (assets/) and served from
 * https://appassets.androidplatform.net so the page is a secure origin (needed for crypto and IndexedDB).
 * Nothing is loaded from the internet; all shop data stays in this app's storage on the phone.
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String START = "https://" + HOST + "/app.html";
    static final int PICK_FILE = 7;
    private WebView web;
    private ValueCallback<Uri[]> fileCb;

    private static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html"); MIME.put("js", "application/javascript"); MIME.put("css", "text/css");
        MIME.put("png", "image/png"); MIME.put("json", "application/json"); MIME.put("webmanifest", "application/manifest+json");
        MIME.put("svg", "image/svg+xml");
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xFF081A33);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "DPNative");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return new WebResourceResponse("text/plain", "utf-8", 403, "Blocked", null, null);
                String path = u.getPath();
                if (path == null || path.equals("/") || path.isEmpty()) path = "/app.html";
                String name = path.substring(1);
                if (name.contains("..")) return null;
                try {
                    InputStream in = getAssets().open("www/" + name);
                    String ext = name.substring(name.lastIndexOf('.') + 1);
                    String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
                    Map<String, String> h = new HashMap<>();
                    h.put("Cache-Control", "no-cache");
                    return new WebResourceResponse(mime, "utf-8", 200, "OK", h, in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, null);
                }
            }

            @Override
            public boolean onRenderProcessGone(WebView v, android.webkit.RenderProcessGoneDetail d) {
                recreate();
                return true;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                openExternal(u.toString());
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                try { startActivityForResult(Intent.createChooser(i, "Choose backup file"), PICK_FILE); }
                catch (ActivityNotFoundException e) { fileCb = null; cb.onReceiveValue(null); return false; }
                return true;
            }
        });
        if (state != null) web.restoreState(state); else web.loadUrl(START);
    }

    void toast(final String m) { runOnUiThread(() -> Toast.makeText(this, m, Toast.LENGTH_SHORT).show()); }

    void openExternal(String url) {
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Throwable e) {
            Toast.makeText(this, "No app can open this link (is WhatsApp installed?)", Toast.LENGTH_SHORT).show();
        }
    }

    class Bridge {
        @JavascriptInterface
        public void openUrl(final String url) {
            try { openUrlSafe(url); } catch (Throwable t) { }
        }

        private void openUrlSafe(final String url) {
            if (url == null || !(url.startsWith("https://") || url.startsWith("whatsapp:") || url.startsWith("tel:"))) return;
            runOnUiThread(() -> openExternal(url));
        }

        // Never let an exception escape a bridge method: it would close the app.
        @JavascriptInterface
        public boolean shareFile(String name, String text, String type) {
            try { doShare(name, text, type); return true; } catch (Throwable t) { return false; }
        }

        private void doShare(String name, String text, String type) throws Exception {
            String safe = (name == null ? "doodhpulse.txt" : name).replaceAll("[^A-Za-z0-9._-]", "-");
            File dir = new File(getCacheDir(), "share");
            dir.mkdirs();
            File f = new File(dir, safe);
            try (FileOutputStream out = new FileOutputStream(f)) { out.write(text.getBytes(StandardCharsets.UTF_8)); }
            final Uri uri = Uri.parse("content://" + ShareProvider.AUTH + "/" + Uri.encode(safe));
            final String mime = type == null || type.isEmpty() ? "application/octet-stream" : type;
            runOnUiThread(() -> { try {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType(mime);
                i.putExtra(Intent.EXTRA_STREAM, uri);
                i.putExtra(Intent.EXTRA_SUBJECT, safe);
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(i, "Save or send " + safe));
            } catch (Throwable t) { toast("Could not open the share menu"); } });
        }

        @JavascriptInterface
        public void print() {
            runOnUiThread(() -> { try {
                PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                pm.print("DoodhPulse receipt", web.createPrintDocumentAdapter("DoodhPulse receipt"), new PrintAttributes.Builder().build());
            } catch (Throwable t) { toast("Printing is not available on this phone"); } });
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == PICK_FILE && fileCb != null) {
            Uri[] r = null;
            if (res == RESULT_OK && data != null && data.getData() != null) r = new Uri[]{data.getData()};
            fileCb.onReceiveValue(r);
            fileCb = null;
            return;
        }
        super.onActivityResult(req, res, data);
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }
}
