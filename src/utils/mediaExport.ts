import { Capacitor, registerPlugin } from '@capacitor/core';

interface OracleMediaSaverPlugin {
  saveMedia(options: {
    base64: string;
    filename: string;
    mimeType: string;
  }): Promise<{
    saved: boolean;
    method?: string;
    uri?: string;
    location?: string;
  }>;
  shareMedia(options: {
    base64: string;
    filename: string;
    mimeType: string;
  }): Promise<{ shared: boolean }>;
}

const OracleMediaSaver = registerPlugin<OracleMediaSaverPlugin>('OracleMediaSaver');

export interface ExportedMediaDetail {
  id: number;
  filename: string;
  mimeType: string;
  previewUrl: string;
  blob: Blob;
  base64?: string;
  nativeSaved: boolean;
  savedLocation?: string;
  error?: string;
}

export const MEDIA_EXPORTED_EVENT = 'oracle-media-exported';

let seq = 0;

export function sanitizeExportFilename(raw: string, mimeType: string): string {
  const ext = mimeType === 'image/gif' ? '.gif' : '.png';
  const cleaned = (raw || 'oracle-anyang')
    .trim()
    .replace(/[\\/:*?"<>|\x00-\x1f]/g, '_')
    .replace(/^\.+/, '');
  if (!cleaned) return `oracle-anyang${ext}`;
  if (cleaned.toLowerCase().endsWith(ext)) return cleaned;
  const dot = cleaned.lastIndexOf('.');
  return (dot > 0 ? cleaned.slice(0, dot) : cleaned) + ext;
}

export function canvasToBlob(canvas: HTMLCanvasElement, mimeType = 'image/png'): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
          return;
        }
        try {
          const dataUrl = canvas.toDataURL(mimeType);
          const parts = dataUrl.split(',');
          const bin = atob(parts[1] || '');
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          resolve(new Blob([bytes], { type: mimeType }));
        } catch (err) {
          reject(err);
        }
      },
      mimeType,
      0.95
    );
  });
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error || new Error('Failed to encode media'));
    reader.readAsDataURL(blob);
  });
}

export function triggerBrowserDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 15000);
}

export async function saveMediaBlob(
  blob: Blob,
  filename: string,
  mimeType = blob.type || 'image/png'
): Promise<ExportedMediaDetail> {
  const safeName = sanitizeExportFilename(filename, mimeType);
  const previewUrl = URL.createObjectURL(blob);
  const isNative = Capacitor.isNativePlatform();
  let nativeSaved = false;
  let savedLocation: string | undefined;
  let base64: string | undefined;
  let error: string | undefined;

  if (isNative) {
    try {
      base64 = await blobToBase64(blob);
      const res = await OracleMediaSaver.saveMedia({
        base64,
        filename: safeName,
        mimeType,
      });
      nativeSaved = Boolean(res?.saved);
      savedLocation = res?.location || `Pictures/OracleAnyang/${safeName}`;
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    }
  } else {
    try {
      triggerBrowserDownload(blob, safeName);
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    }
  }

  const detail: ExportedMediaDetail = {
    id: ++seq,
    filename: safeName,
    mimeType,
    previewUrl,
    blob,
    base64,
    nativeSaved,
    savedLocation,
    error,
  };

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<ExportedMediaDetail>(MEDIA_EXPORTED_EVENT, { detail }));
  }

  return detail;
}

export async function saveCanvasImage(
  canvas: HTMLCanvasElement,
  filename: string,
  mimeType = 'image/png'
): Promise<ExportedMediaDetail> {
  const blob = await canvasToBlob(canvas, mimeType);
  return saveMediaBlob(blob, filename, mimeType);
}

export async function shareExportedMedia(detail: ExportedMediaDetail): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    try {
      const base64 = detail.base64 ?? (await blobToBase64(detail.blob));
      await OracleMediaSaver.shareMedia({
        base64,
        filename: detail.filename,
        mimeType: detail.mimeType,
      });
      return true;
    } catch {
      return false;
    }
  }

  if (typeof navigator !== 'undefined' && navigator.share && typeof File !== 'undefined') {
    try {
      const file = new File([detail.blob], detail.filename, { type: detail.mimeType });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: detail.filename,
        });
        return true;
      }
    } catch {
      return false;
    }
  }

  triggerBrowserDownload(detail.blob, detail.filename);
  return true;
}
