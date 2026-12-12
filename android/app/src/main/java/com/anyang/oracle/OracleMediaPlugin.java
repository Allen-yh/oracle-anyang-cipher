package com.anyang.oracle;

import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

@CapacitorPlugin(name = "OracleMediaSaver")
public class OracleMediaPlugin extends Plugin {

    private static String sanitizeFilename(String raw, String mimeType) {
        String base = (raw == null || raw.trim().isEmpty()) ? "oracle-anyang" : raw.trim();
        base = base.replaceAll("[\\\\/:*?\"<>|\\x00-\\x1F]", "_");
        base = base.replaceAll("^\\.+", "");
        if (base.isEmpty()) base = "oracle-anyang";
        boolean isGif = "image/gif".equalsIgnoreCase(mimeType);
        String targetExt = isGif ? ".gif" : ".png";
        if (!base.toLowerCase().endsWith(targetExt)) {
            int dot = base.lastIndexOf('.');
            if (dot > 0) base = base.substring(0, dot);
            base = base + targetExt;
        }
        return base;
    }

    private static byte[] decodeBase64Payload(String raw) {
        if (raw == null) return new byte[0];
        int comma = raw.indexOf(',');
        String payload = comma >= 0 ? raw.substring(comma + 1) : raw;
        return Base64.decode(payload, Base64.DEFAULT);
    }

    private File writeCacheFile(String safeName, byte[] bytes) throws Exception {
        File dir = new File(getContext().getCacheDir(), "shared_media");
        if (!dir.exists() && !dir.mkdirs()) {
            throw new IllegalStateException("Could not create cache export directory");
        }
        File outFile = new File(dir, safeName);
        try (FileOutputStream fos = new FileOutputStream(outFile)) {
            fos.write(bytes);
            fos.flush();
        }
        return outFile;
    }

    private void launchShareChooser(Uri contentUri, String mimeType, String title) {
        Intent shareIntent = new Intent(Intent.ACTION_SEND);
        shareIntent.setType(mimeType);
        shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
        shareIntent.setClipData(ClipData.newRawUri(title, contentUri));
        shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        Intent chooser = Intent.createChooser(shareIntent, title);
        chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        getActivity().runOnUiThread(() -> getActivity().startActivity(chooser));
    }

    @PluginMethod
    public void saveMedia(PluginCall call) {
        String base64 = call.getString("base64");
        if (base64 == null || base64.isEmpty()) {
            call.reject("Missing base64 media payload");
            return;
        }
        String mimeType = call.getString("mimeType", "image/png");
        String safeName = sanitizeFilename(call.getString("filename"), mimeType);

        try {
            byte[] bytes = decodeBase64Payload(base64);
            if (bytes.length == 0) {
                call.reject("Empty image data");
                return;
            }

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentResolver resolver = getContext().getContentResolver();
                ContentValues values = new ContentValues();
                values.put(MediaStore.Images.Media.DISPLAY_NAME, safeName);
                values.put(MediaStore.Images.Media.MIME_TYPE, mimeType);
                values.put(
                    MediaStore.Images.Media.RELATIVE_PATH,
                    Environment.DIRECTORY_PICTURES + "/OracleAnyang"
                );
                values.put(MediaStore.Images.Media.IS_PENDING, 1);

                Uri collection = MediaStore.Images.Media.EXTERNAL_CONTENT_URI;
                Uri itemUri = resolver.insert(collection, values);
                if (itemUri == null) {
                    call.reject("MediaStore insert returned null");
                    return;
                }
                try (OutputStream os = resolver.openOutputStream(itemUri)) {
                    if (os == null) {
                        resolver.delete(itemUri, null, null);
                        call.reject("Failed to open output stream");
                        return;
                    }
                    os.write(bytes);
                    os.flush();
                } catch (Exception writeErr) {
                    resolver.delete(itemUri, null, null);
                    throw writeErr;
                }

                ContentValues publishValues = new ContentValues();
                publishValues.put(MediaStore.Images.Media.IS_PENDING, 0);
                resolver.update(itemUri, publishValues, null, null);

                JSObject ret = new JSObject();
                ret.put("saved", true);
                ret.put("method", "mediastore");
                ret.put("uri", itemUri.toString());
                ret.put("location", "Pictures/OracleAnyang/" + safeName);
                call.resolve(ret);
                return;
            }

            // Android 8.x / 9.x fallback without requiring legacy storage permission prompts
            File cacheFile = writeCacheFile(safeName, bytes);
            Uri contentUri = FileProvider.getUriForFile(
                getContext(),
                getContext().getPackageName() + ".fileprovider",
                cacheFile
            );
            launchShareChooser(contentUri, mimeType, safeName);

            JSObject ret = new JSObject();
            ret.put("saved", true);
            ret.put("method", "share");
            ret.put("uri", contentUri.toString());
            ret.put("location", safeName);
            call.resolve(ret);
        } catch (Exception ex) {
            call.reject("Failed to save media: " + ex.getMessage(), ex);
        }
    }

    @PluginMethod
    public void shareMedia(PluginCall call) {
        String base64 = call.getString("base64");
        if (base64 == null || base64.isEmpty()) {
            call.reject("Missing base64 media payload");
            return;
        }
        String mimeType = call.getString("mimeType", "image/png");
        String safeName = sanitizeFilename(call.getString("filename"), mimeType);

        try {
            byte[] bytes = decodeBase64Payload(base64);
            if (bytes.length == 0) {
                call.reject("Empty image data");
                return;
            }
            File cacheFile = writeCacheFile(safeName, bytes);
            Uri contentUri = FileProvider.getUriForFile(
                getContext(),
                getContext().getPackageName() + ".fileprovider",
                cacheFile
            );
            launchShareChooser(contentUri, mimeType, safeName);
            JSObject ret = new JSObject();
            ret.put("shared", true);
            call.resolve(ret);
        } catch (Exception ex) {
            call.reject("Failed to share media: " + ex.getMessage(), ex);
        }
    }
}
