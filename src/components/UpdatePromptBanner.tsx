import { Capacitor } from '@capacitor/core';
import { Download, RefreshCw, Sparkles, X } from 'lucide-react';
import { LangCode } from '../types/oracle';
import {
  applyWebHotUpdate,
  dismissUpdateVersion,
  getCurrentAppVersion,
  RemoteReleaseInfo,
} from '../utils/appUpdater';
import { playChiselTick } from '../utils/audioAndExport';

const COPY: Record<
  LangCode,
  {
    title: (v: string) => string;
    current: (v: string) => string;
    downloadApk: string;
    refreshWeb: string;
    later: string;
  }
> = {
  zh: {
    title: (v) => `发现新版本 v${v}`,
    current: (v) => `当前 v${v} · 已有新内容发布`,
    downloadApk: '立即下载新版 APK 升级',
    refreshWeb: '立即更新至最新版',
    later: '稍后',
  },
  en: {
    title: (v) => `New Version v${v} Available`,
    current: (v) => `Current v${v} · Fresh update ready`,
    downloadApk: 'Download Latest APK',
    refreshWeb: 'Update Now',
    later: 'Later',
  },
  fr: {
    title: (v) => `Nouvelle version v${v}`,
    current: (v) => `Actuelle v${v} · Mise à jour prête`,
    downloadApk: 'Télécharger l’APK',
    refreshWeb: 'Mettre à jour',
    later: 'Plus tard',
  },
  de: {
    title: (v) => `Neue Version v${v}`,
    current: (v) => `Aktuell v${v} · Update verfügbar`,
    downloadApk: 'Neue APK laden',
    refreshWeb: 'Jetzt aktualisieren',
    later: 'Später',
  },
  es: {
    title: (v) => `Nueva versión v${v}`,
    current: (v) => `Actual v${v} · Actualización lista`,
    downloadApk: 'Descargar APK',
    refreshWeb: 'Actualizar ahora',
    later: 'Luego',
  },
  ja: {
    title: (v) => `新バージョン v${v} が公開されました`,
    current: (v) => `現在 v${v} · アップデートがあります`,
    downloadApk: '最新APKをダウンロード',
    refreshWeb: '今すぐ更新',
    later: 'あとで',
  },
  ru: {
    title: (v) => `Доступна новая версия v${v}`,
    current: (v) => `Текущая v${v} · Готово обновление`,
    downloadApk: 'Скачать новый APK',
    refreshWeb: 'Обновить сейчас',
    later: 'Позже',
  },
};

export function UpdatePromptBanner({
  update,
  lang,
  onClose,
}: {
  update: RemoteReleaseInfo;
  lang: LangCode;
  onClose: () => void;
}) {
  const c = COPY[lang];
  const isNative = Capacitor.isNativePlatform();
  const current = getCurrentAppVersion();

  const handleAction = async () => {
    playChiselTick();
    if (isNative && update.apkUrl) {
      window.open(update.apkUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (update.source === 'manifest' || update.source === 'sw') {
      await applyWebHotUpdate();
      return;
    }
    if (update.apkUrl) {
      window.open(update.apkUrl, '_blank', 'noopener,noreferrer');
    } else {
      await applyWebHotUpdate();
    }
  };

  return (
    <aside
      role="status"
      aria-live="polite"
      className="mx-3 mt-2 rounded-2xl border border-[#FFD97D]/45 bg-[#171310]/95 p-3 text-xs text-[#EDE6D6] shadow-[0_8px_28px_rgba(0,0,0,0.65)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="flex items-center gap-1.5 font-semibold text-[#FFD97D]">
            <Sparkles className="h-3.5 w-3.5 text-[#C8A25A]" aria-hidden="true" />
            <span>{c.title(update.version)}</span>
          </p>
          <p className="text-[10px] text-[#A89F8D]">{c.current(current)}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            playChiselTick();
            dismissUpdateVersion(update.version);
            onClose();
          }}
          aria-label={c.later}
          className="rounded-full p-1 text-[#9E9382] hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {update.notes.length > 0 && (
        <ul className="mt-2 space-y-0.5 border-t border-[#C8A25A]/15 pt-1.5 text-[11px] text-[#D7C6A5]">
          {update.notes.slice(0, 3).map((line, i) => (
            <li key={i}>· {line}</li>
          ))}
        </ul>
      )}

      <div className="mt-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={handleAction}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C8A25A] hover:bg-[#d8b46d] px-3 py-1.5 text-[11px] font-semibold text-[#110D0B] cursor-pointer transition-colors"
        >
          {isNative && update.apkUrl ? (
            <>
              <Download className="h-3.5 w-3.5" />
              {c.downloadApk}
            </>
          ) : (
            <>
              <RefreshCw className="h-3.5 w-3.5" />
              {c.refreshWeb}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            playChiselTick();
            dismissUpdateVersion(update.version);
            onClose();
          }}
          className="rounded-full border border-[#C8A25A]/30 px-3 py-1.5 text-[11px] text-[#C7BBA7] hover:text-white cursor-pointer"
        >
          {c.later}
        </button>
      </div>
    </aside>
  );
}
