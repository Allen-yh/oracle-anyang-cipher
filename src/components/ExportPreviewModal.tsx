import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Check, Download, Share2, X } from 'lucide-react';
import { LangCode } from '../types/oracle';
import {
  ExportedMediaDetail,
  MEDIA_EXPORTED_EVENT,
  shareExportedMedia,
  triggerBrowserDownload,
} from '../utils/mediaExport';
import { playChiselTick } from '../utils/audioAndExport';

const COPY: Record<
  LangCode,
  {
    savedGallery: string;
    savedLocal: string;
    saveError: string;
    holdHint: string;
    downloadAgain: string;
    share: string;
    close: string;
  }
> = {
  zh: {
    savedGallery: '已保存至系统相册',
    savedLocal: '已导出到本地文件',
    saveError: '保存失败，请尝试「分享」或长按下方图片另存',
    holdHint: '若手机浏览器未自动保存，可点击「分享」或长按图片保存',
    downloadAgain: '再次下载',
    share: '分享 / 另存',
    close: '关闭',
  },
  en: {
    savedGallery: 'Saved to Photo Gallery',
    savedLocal: 'Downloaded to Device',
    saveError: 'Could not save automatically. Tap Share or press & hold preview.',
    holdHint: 'On mobile browsers, tap Share or press & hold the image to save.',
    downloadAgain: 'Download Again',
    share: 'Share / Save',
    close: 'Close',
  },
  fr: {
    savedGallery: 'Enregistré dans la galerie',
    savedLocal: 'Téléchargé localement',
    saveError: 'Échec de l’enregistrement automatique. Utilisez Partager.',
    holdHint: 'Sur mobile, touchez Partager ou maintenez l’image appuyée.',
    downloadAgain: 'Télécharger encore',
    share: 'Partager',
    close: 'Fermer',
  },
  de: {
    savedGallery: 'In der Galerie gespeichert',
    savedLocal: 'Lokal heruntergeladen',
    saveError: 'Automatisches Speichern fehlgeschlagen. Nutzen Sie Teilen.',
    holdHint: 'Auf Mobilgeräten Teilen tippen oder Bild gedrückt halten.',
    downloadAgain: 'Erneut laden',
    share: 'Teilen',
    close: 'Schließen',
  },
  es: {
    savedGallery: 'Guardado en la galería',
    savedLocal: 'Descargado en el dispositivo',
    saveError: 'Error al guardar. Usa Compartir o mantén pulsada la imagen.',
    holdHint: 'En navegador móvil, pulsa Compartir o mantén la imagen.',
    downloadAgain: 'Descargar de nuevo',
    share: 'Compartir',
    close: 'Cerrar',
  },
  ja: {
    savedGallery: '写真アルバムに保存しました',
    savedLocal: '端末に保存しました',
    saveError: '保存に失敗しました。共有または長押しで保存してください。',
    holdHint: '自動保存されない場合は「共有」または画像長押しで保存できます',
    downloadAgain: 'もう一度保存',
    share: '共有 / 保存',
    close: '閉じる',
  },
  ru: {
    savedGallery: 'Сохранено в галерею',
    savedLocal: 'Файл загружен на устройство',
    saveError: 'Не удалось сохранить автоматически. Нажмите «Поделиться».',
    holdHint: 'На телефоне нажмите «Поделиться» или удерживайте изображение.',
    downloadAgain: 'Скачать снова',
    share: 'Поделиться',
    close: 'Закрыть',
  },
};

export function ExportPreviewModal({ lang }: { lang: LangCode }) {
  const [item, setItem] = useState<ExportedMediaDetail | null>(null);
  const c = COPY[lang];
  const isNative = Capacitor.isNativePlatform();

  useEffect(() => {
    const onExported = (e: Event) => {
      const detail = (e as CustomEvent<ExportedMediaDetail>).detail;
      if (!detail) return;
      setItem((prev) => {
        if (prev?.previewUrl && prev.previewUrl !== detail.previewUrl) {
          URL.revokeObjectURL(prev.previewUrl);
        }
        return detail;
      });
    };
    window.addEventListener(MEDIA_EXPORTED_EVENT, onExported);
    return () => window.removeEventListener(MEDIA_EXPORTED_EVENT, onExported);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setItem((prev) => {
          if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
          return null;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleClose = () => {
    playChiselTick();
    if (item?.previewUrl) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItem(null);
  };

  if (!item) return null;

  const statusText = item.error
    ? c.saveError
    : item.nativeSaved
      ? c.savedGallery
      : c.savedLocal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={statusText}
      onClick={handleClose}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] lg:max-w-[420px] rounded-2xl border border-[#C8A25A]/50 bg-[#121114] p-4 shadow-2xl space-y-3 text-[#EDE6D6]"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#FFD97D]">
              <Check className="h-4 w-4 shrink-0 text-[#C8A25A]" aria-hidden="true" />
              <span>{statusText}</span>
            </p>
            <p className="truncate text-[11px] font-mono text-[#9E9382]">
              {item.savedLocation || item.filename}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={c.close}
            className="rounded-full bg-white/5 p-1.5 text-[#A89F8D] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#C8A25A]/25 bg-black/70 flex items-center justify-center max-h-[52dvh]">
          <img
            src={item.previewUrl}
            alt={item.filename}
            className="max-h-[50dvh] w-auto object-contain"
          />
        </div>

        {!isNative && (
          <p className="text-[11px] leading-relaxed text-[#A89F8D]">{c.holdHint}</p>
        )}

        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              void shareExportedMedia(item);
            }}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C8A25A] hover:bg-[#d8b46d] px-3 py-2 text-xs font-semibold text-[#110D0B] cursor-pointer transition-colors"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{c.share}</span>
          </button>

          {!isNative && (
            <button
              type="button"
              onClick={() => {
                playChiselTick();
                triggerBrowserDownload(item.blob, item.filename);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C8A25A]/40 px-3.5 py-2 text-xs text-[#FFD97D] hover:bg-[#C8A25A]/15 cursor-pointer transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{c.downloadAgain}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
