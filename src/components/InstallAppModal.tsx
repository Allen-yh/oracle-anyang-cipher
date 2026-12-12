import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, ExternalLink, Laptop, Smartphone, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LangCode } from '../types/oracle';
import { playChiselTick } from '../utils/audioAndExport';
import { sanitizeDomesticBaseUrl } from '../utils/domesticUrl';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const REPO_SLUG = import.meta.env.VITE_GITHUB_REPO?.trim() || 'Allen-yh/oracle-anyang-cipher';
const DOMESTIC_BASE = sanitizeDomesticBaseUrl(import.meta.env.VITE_DOMESTIC_BASE_URL);
const APK_DIRECT_URL = `https://github.com/${REPO_SLUG}/releases/latest/download/oracle-anyang.apk`;
const RELEASES_PAGE_URL = `https://github.com/${REPO_SLUG}/releases/latest`;

const COPY: Record<
  LangCode,
  {
    title: string;
    subtitle: string;
    androidTitle: string;
    androidDesc: string;
    downloadApk: string;
    allReleases: string;
    wechatHint: string;
    pwaTitle: string;
    pwaReadyDesc: string;
    pwaInstallBtn: string;
    pwaInstalled: string;
    iosGuide: string;
    desktopGuide: string;
    copyLink: string;
    copied: string;
    close: string;
  }
> = {
  zh: {
    title: '安装 ORACLE · 殷契到本地',
    subtitle: '支持 Android 手机独立安装包，以及电脑 / 手机浏览器直接安装为本机桌面应用。',
    androidTitle: 'Android 手机客户端 (.apk)',
    androidDesc: '完整内置甲骨字库、音律与系统相册直存功能，安装后可离线开启。',
    downloadApk: '立即下载 Android APK',
    allReleases: '打开发布页（备选镜像）',
    wechatHint: '检测到微信内置浏览器：微信会屏蔽直接下载 APK，请点击右上角「···」选择「在浏览器中打开」后再下载。',
    pwaTitle: '电脑 / 手机本机桌面应用 (PWA)',
    pwaReadyDesc: '当前浏览器已就绪，点击下方按钮即可直接安装为独立窗口应用（无地址栏、可离线使用）。',
    pwaInstallBtn: '一键安装到本机桌面',
    pwaInstalled: '已发起本机安装，请在桌面或应用列表查看',
    iosGuide: 'iPhone / iPad：请用 Safari 打开本页，点击底栏「分享 ↑」按钮，再选择「添加到主屏幕」。',
    desktopGuide: '电脑端（Chrome / Edge）：点击地址栏右侧的「安装应用」图标，或浏览器菜单「将此站点安装为应用」。',
    copyLink: '复制本页网址（在系统浏览器打开）',
    copied: '已复制网址',
    close: '关闭',
  },
  en: {
    title: 'Install ORACLE · 殷契 Locally',
    subtitle: 'Get the native Android APK or install this web app directly onto your computer or phone.',
    androidTitle: 'Android App Package (.apk)',
    androidDesc: 'Includes full glyph corpus, ritual audio, and direct Photo Gallery exports.',
    downloadApk: 'Download Android APK',
    allReleases: 'Open GitHub Releases',
    wechatHint: 'WeChat in-app browser detected: tap the top-right "···" menu and choose "Open in Browser" to download the APK.',
    pwaTitle: 'Desktop / Mobile Local App (PWA)',
    pwaReadyDesc: 'Your browser supports one-click installation into a standalone offline-ready app window.',
    pwaInstallBtn: 'Install App to Device',
    pwaInstalled: 'Install prompt accepted — check your desktop or home screen.',
    iosGuide: 'iPhone / iPad: Open in Safari, tap the Share button, then choose "Add to Home Screen".',
    desktopGuide: 'Desktop (Chrome / Edge): Click the "Install" icon in the address bar or browser menu.',
    copyLink: 'Copy App URL',
    copied: 'URL Copied',
    close: 'Close',
  },
  fr: {
    title: 'Installer ORACLE · 殷契',
    subtitle: 'Téléchargez l’APK Android ou installez l’application web sur votre appareil.',
    androidTitle: 'Application Android (.apk)',
    androidDesc: 'Corpus complet, ambiance sonore et export direct vers la galerie.',
    downloadApk: 'Télécharger l’APK Android',
    allReleases: 'Ouvrir les versions GitHub',
    wechatHint: 'Navigateur WeChat détecté : touchez « ··· » en haut à droite puis « Ouvrir dans le navigateur ».',
    pwaTitle: 'Application locale Bureau / Mobile (PWA)',
    pwaReadyDesc: 'Votre navigateur permet l’installation en un clic dans une fenêtre dédiée.',
    pwaInstallBtn: 'Installer sur cet appareil',
    pwaInstalled: 'Installation lancée — vérifiez votre bureau ou écran d’accueil.',
    iosGuide: 'iPhone / iPad : Ouvrez dans Safari, touchez Partager puis « Sur l’écran d’accueil ».',
    desktopGuide: 'Ordinateur (Chrome / Edge) : Cliquez sur l’icône d’installation dans la barre d’adresse.',
    copyLink: 'Copier le lien',
    copied: 'Lien copié',
    close: 'Fermer',
  },
  de: {
    title: 'ORACLE · 殷契 installieren',
    subtitle: 'Laden Sie die Android-APK herunter oder installieren Sie diese Web-App lokal auf Ihrem Gerät.',
    androidTitle: 'Android-Installationspaket (.apk)',
    androidDesc: 'Vollständiges Zeichenarchiv, Klangkulisse und direkter Galerie-Export.',
    downloadApk: 'Android-APK herunterladen',
    allReleases: 'GitHub-Releases öffnen',
    wechatHint: 'WeChat-Browser erkannt: Tippen Sie oben rechts auf „···“ → „Im Browser öffnen“, um die APK zu laden.',
    pwaTitle: 'Lokale Desktop- / Mobil-App (PWA)',
    pwaReadyDesc: 'Ihr Browser unterstützt die Ein-Klick-Installation als eigenständige App.',
    pwaInstallBtn: 'App lokal installieren',
    pwaInstalled: 'Installation gestartet — prüfen Sie Ihren Desktop oder Startbildschirm.',
    iosGuide: 'iPhone / iPad: In Safari öffnen, „Teilen“ tippen und „Zum Home-Bildschirm“ wählen.',
    desktopGuide: 'Desktop (Chrome / Edge): Installieren-Symbol in der Adressleiste anklicken.',
    copyLink: 'Link kopieren',
    copied: 'Kopiert',
    close: 'Schließen',
  },
  es: {
    title: 'Instalar ORACLE · 殷契',
    subtitle: 'Descarga el APK de Android o instala la aplicación web directamente en tu dispositivo.',
    androidTitle: 'Aplicación Android (.apk)',
    androidDesc: 'Incluye el corpus completo, audio ritual y guardado directo en la galería.',
    downloadApk: 'Descargar APK Android',
    allReleases: 'Abrir lanzamientos en GitHub',
    wechatHint: 'Navegador de WeChat detectado: pulsa «···» arriba a la derecha y elige «Abrir en el navegador».',
    pwaTitle: 'Aplicación local Escritorio / Móvil (PWA)',
    pwaReadyDesc: 'Tu navegador admite la instalación en un clic como ventana independiente.',
    pwaInstallBtn: 'Instalar en este dispositivo',
    pwaInstalled: 'Instalación iniciada: revisa tu escritorio o pantalla de inicio.',
    iosGuide: 'iPhone / iPad: Abre en Safari, pulsa Compartir y «Añadir a pantalla de inicio».',
    desktopGuide: 'Escritorio (Chrome / Edge): Pulsa el icono de instalar en la barra de direcciones.',
    copyLink: 'Copiar enlace',
    copied: 'Enlace copiado',
    close: 'Cerrar',
  },
  ja: {
    title: 'ORACLE · 殷契 を端末にインストール',
    subtitle: 'Android版APKのダウンロード、またはPC・スマホへのローカルWebアプリ登録ができます。',
    androidTitle: 'Android アプリ (.apk)',
    androidDesc: '甲骨文字コーパス・音響・端末アルバム保存をフル収録したネイティブ版です。',
    downloadApk: 'Android APK をダウンロード',
    allReleases: 'GitHub リリースページを開く',
    wechatHint: 'WeChat内ブラウザではAPK保存が制限されます。右上の「···」から「ブラウザで開く」をご利用ください。',
    pwaTitle: 'PC / スマホ ローカルアプリ化 (PWA)',
    pwaReadyDesc: 'ワンクリックでアドレスバーなしの独立ウィンドウアプリとして端末に保存できます。',
    pwaInstallBtn: 'この端末にインストール',
    pwaInstalled: 'インストールを開始しました。デスクトップまたはホーム画面をご確認ください。',
    iosGuide: 'iPhone / iPad：Safariで開き、共有ボタンから「ホーム画面に追加」を選択してください。',
    desktopGuide: 'PC (Chrome / Edge)：アドレスバー右端の「インストール」アイコンから追加できます。',
    copyLink: 'URLをコピー',
    copied: 'コピーしました',
    close: '閉じる',
  },
  ru: {
    title: 'Установить ORACLE · 殷契',
    subtitle: 'Скачайте Android APK или установите веб-приложение локально на ПК или телефон.',
    androidTitle: 'Приложение для Android (.apk)',
    androidDesc: 'Полный корпус знаков, ритуальный звук и прямое сохранение в галерею.',
    downloadApk: 'Скачать Android APK',
    allReleases: 'Открыть релизы GitHub',
    wechatHint: 'Обнаружен браузер WeChat: нажмите «···» справа вверху и выберите «Открыть в браузере».',
    pwaTitle: 'Локальное приложение ПК / Телефон (PWA)',
    pwaReadyDesc: 'Ваш браузер поддерживает установку в один клик как отдельное окно приложения.',
    pwaInstallBtn: 'Установить на устройство',
    pwaInstalled: 'Установка запущена — проверьте рабочий стол или экран «Домой».',
    iosGuide: 'iPhone / iPad: откройте в Safari, нажмите «Поделиться» → «На экран „Домой“».',
    desktopGuide: 'ПК (Chrome / Edge): нажмите значок «Установить» в адресной строке браузера.',
    copyLink: 'Скопировать ссылку',
    copied: 'Ссылка скопирована',
    close: 'Закрыть',
  },
};

export function InstallAppModal({
  open,
  lang,
  onClose,
}: {
  open: boolean;
  lang: LangCode;
  onClose: () => void;
}) {
  const c = COPY[lang];
  const [promptEvt, setPromptEvt] = useState<BeforeInstallPromptEvent | null>(() => {
    if (typeof window === 'undefined') return null;
    return (window as unknown as { __ORACLE_PWA_PROMPT?: BeforeInstallPromptEvent }).__ORACLE_PWA_PROMPT ?? null;
  });
  const [installedNotice, setInstalledNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isWeChat = /MicroMessenger/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isOnGithubPages =
    typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');
  const isHttpOrigin =
    typeof window !== 'undefined' && window.location.protocol.startsWith('http');
  const domesticApkUrl = !isOnGithubPages && isHttpOrigin
    ? './downloads/oracle-anyang.apk'
    : DOMESTIC_BASE
      ? `${DOMESTIC_BASE}/downloads/oracle-anyang.apk`
      : '';

  useEffect(() => {
    const syncPrompt = () => {
      const p = (window as unknown as { __ORACLE_PWA_PROMPT?: BeforeInstallPromptEvent }).__ORACLE_PWA_PROMPT ?? null;
      setPromptEvt(p);
    };
    syncPrompt();
    window.addEventListener('oracle-pwa-ready', syncPrompt);
    return () => window.removeEventListener('oracle-pwa-ready', syncPrompt);
  }, [open]);

  const handleInstallPwa = async () => {
    if (!promptEvt) return;
    playChiselTick();
    try {
      await promptEvt.prompt();
      const choice = await promptEvt.userChoice;
      if (choice?.outcome === 'accepted') {
        setInstalledNotice(true);
        (window as unknown as { __ORACLE_PWA_PROMPT?: BeforeInstallPromptEvent | null }).__ORACLE_PWA_PROMPT = null;
        setPromptEvt(null);
      }
    } catch {
      // ignore cancelled prompt
    }
  };

  const handleCopyUrl = async () => {
    playChiselTick();
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={c.title}
          onClick={onClose}
          className="fixed inset-0 z-[115] flex items-end sm:items-center justify-center bg-black/82 backdrop-blur-md p-3 sm:p-4"
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] lg:max-w-[540px] max-h-[88dvh] overflow-y-auto museum-scroll rounded-2xl border border-[#C8A25A]/45 bg-[#121114] p-4 sm:p-5 text-[#EDE6D6] shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#C8A25A]/20 pb-3">
              <div>
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[#FFD97D]">
                  <Sparkles className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                  <span>{c.title}</span>
                </h2>
                <p className="mt-1 text-[11px] leading-relaxed text-[#A89F8D]">{c.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={c.close}
                className="rounded-full bg-white/5 p-1.5 text-[#A89F8D] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 1. Android APK Download */}
            <section className="space-y-2.5 rounded-xl border border-[#C8A25A]/30 bg-black/45 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FFD97D]">
                <Smartphone className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                <span>{c.androidTitle}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#C7BBA7]">{c.androidDesc}</p>

              {isWeChat && (
                <p className="rounded-lg border border-[#FFD97D]/35 bg-[#C8A25A]/15 px-2.5 py-2 text-[11px] leading-relaxed text-[#FFD97D]">
                  {c.wechatHint}
                </p>
              )}

              <div className="flex flex-wrap gap-2 pt-0.5">
                {domesticApkUrl && (
                  <a
                    href={domesticApkUrl}
                    download="oracle-anyang.apk"
                    className="inline-flex flex-1 min-w-[180px] items-center justify-center gap-1.5 rounded-full bg-[#C8A25A] hover:bg-[#d8b46d] px-4 py-2 text-xs font-semibold text-[#110D0B] transition-colors"
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'zh' ? '国内高速直连下载 (.apk)' : `${c.downloadApk} (CN)`}</span>
                  </a>
                )}
                <a
                  href={APK_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex flex-1 min-w-[180px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    domesticApkUrl
                      ? 'border border-[#C8A25A]/45 text-[#FFD97D] hover:bg-[#C8A25A]/15'
                      : 'bg-[#C8A25A] hover:bg-[#d8b46d] text-[#110D0B]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{domesticApkUrl && lang === 'zh' ? 'GitHub 海外下载 (.apk)' : c.downloadApk}</span>
                </a>
                <a
                  href={RELEASES_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C8A25A]/35 px-3.5 py-2 text-[11px] text-[#FFD97D] hover:bg-[#C8A25A]/15 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{c.allReleases}</span>
                </a>
              </div>
            </section>

            {/* 2. Desktop / Mobile PWA Local Install */}
            <section className="space-y-2.5 rounded-xl border border-[#C8A25A]/25 bg-black/35 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#FFD97D]">
                <Laptop className="h-4 w-4 text-[#C8A25A]" aria-hidden="true" />
                <span>{c.pwaTitle}</span>
              </div>

              {promptEvt ? (
                <>
                  <p className="text-[11px] leading-relaxed text-[#C7BBA7]">{c.pwaReadyDesc}</p>
                  <button
                    type="button"
                    onClick={() => void handleInstallPwa()}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#FFD97D]/55 bg-[#C8A25A]/20 hover:bg-[#C8A25A]/30 px-4 py-2 text-xs font-semibold text-[#FFD97D] cursor-pointer transition-colors"
                  >
                    <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{c.pwaInstallBtn}</span>
                  </button>
                </>
              ) : (
                <p className="text-[11px] leading-relaxed text-[#C7BBA7]">
                  {isIOS ? c.iosGuide : c.desktopGuide}
                </p>
              )}

              {installedNotice && (
                <p className="text-[11px] text-[#FFD97D] font-medium">{c.pwaInstalled}</p>
              )}

              <button
                type="button"
                onClick={() => void handleCopyUrl()}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] px-3.5 py-1.5 text-[11px] text-[#D7C6A5] cursor-pointer transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#FFD97D]" /> : <Copy className="h-3.5 w-3.5 text-[#C8A25A]" />}
                <span>{copied ? c.copied : c.copyLink}</span>
              </button>
            </section>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
