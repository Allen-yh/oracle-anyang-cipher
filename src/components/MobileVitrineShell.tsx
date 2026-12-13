import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Capacitor } from '@capacitor/core';
import { Calendar, Check, ChevronDown, Compass, Feather, Flame, Globe, MapPin, Search, Smartphone, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CITY_KEY, cityName, getNearbyCity, LOCATION_COPY, readCityPreference } from '../utils/cityLocation';
import { LANGUAGES, UI_TEXT } from '../data/i18n';
import { COMMON_COPY } from '../data/commonCopy';
import { getDistanceToAnyangKm, GLOBAL_CITIES } from '../data/semanticHub';
import { CityLocation, LangCode, WeatherSnapshot } from '../types/oracle';
import { searchGlobalCities, WEATHER_LABELS } from '../utils/geoAndIntent';
import { AudioStatusSnapshot, playChiselTick, retryAmbientSoundscape, subscribeAudioStatus } from '../utils/audioAndExport';
import { InstallAppModal } from './InstallAppModal';

export type VitrineTab = 'daily' | 'decode' | 'divination' | 'scroll';

const INSTALL_APP_LABEL: Record<LangCode, { desktop: string; mobile: string }> = {
  zh: { desktop: '安装 / APK', mobile: '安装' },
  en: { desktop: 'Install / APK', mobile: 'App' },
  fr: { desktop: 'Installer', mobile: 'App' },
  de: { desktop: 'Installieren', mobile: 'App' },
  es: { desktop: 'Instalar', mobile: 'App' },
  ja: { desktop: 'アプリ導入', mobile: 'App' },
  ru: { desktop: 'Установить', mobile: 'App' },
};

interface MobileVitrineShellProps {
  lang: LangCode;
  onChangeLang: (l: LangCode) => void;
  tab: VitrineTab;
  onChangeTab: (t: VitrineTab) => void;
  city: CityLocation;
  onChangeCity: (c: CityLocation) => void;
  weather: WeatherSnapshot | null;
  soundOn: boolean;
  onToggleSound: () => void;
  children: React.ReactNode;
}

export const MobileVitrineShell: React.FC<MobileVitrineShellProps> = ({
  lang,
  onChangeLang,
  tab,
  onChangeTab,
  city,
  onChangeCity,
  weather,
  soundOn,
  onToggleSound,
  children,
}) => {
  const t = UI_TEXT[lang];
  const [cityOpen, setCityOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityLocation[]>([]);
  const [searching, setSearching] = useState(false);

  const [mode, setMode] = useState(() => readCityPreference()?.mode);
  const [status, setStatus] = useState<'busy' | 'denied' | 'off' | 'timeout' | 'failed' | null>(null);
  const [audioStatus, setAudioStatus] = useState<AudioStatusSnapshot>({ phase: 'idle', mode: 'full' });
  const [searchFailed, setSearchFailed] = useState(false);
  const locationRequest = useRef(0);
  const mainRef = useRef<HTMLElement>(null);
  const copy = LOCATION_COPY[lang];
  const distKm = getDistanceToAnyangKm(city.lat, city.lng);
  const isNative = Capacitor.isNativePlatform();

  useEffect(() => subscribeAudioStatus(setAudioStatus), []);
  useEffect(() => { mainRef.current?.scrollTo(0, 0); }, [tab]);
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        setCityOpen(false);
        setInstallOpen(false);
        return;
      }
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.tagName === 'SELECT' ||
          el.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tabHotkeys: Record<string, VitrineTab> = {
        '1': 'daily',
        '2': 'decode',
        '3': 'divination',
        '4': 'scroll',
      };
      if (tabHotkeys[e.key]) {
        playChiselTick();
        onChangeTab(tabHotkeys[e.key]);
      } else if (e.key === 'm' || e.key === 'M') {
        onToggleSound();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onChangeTab, onToggleSound]);
  useEffect(() => {
    let active = true;
    setResults([]);
    setSearchFailed(false);
    setSearching(false);
    if (!cityOpen || query.trim().length < 2) return;
    setSearching(true);
    const timer = window.setTimeout(async () => {
      try {
        const list = await searchGlobalCities(query, lang);
        if (active) setResults(list);
      } catch {
        if (active) setSearchFailed(true);
      } finally {
        if (active) setSearching(false);
      }
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [cityOpen, query, lang]);

  function selectCity(selected: CityLocation, source: 'manual' | 'auto') {
    locationRequest.current++;
    try {
      localStorage.setItem(CITY_KEY, JSON.stringify({ mode: source, city: selected }));
    } catch {
      // ignore storage quota errors
    }
    onChangeCity(selected);
    setMode(source);
    setStatus(null);
    setCityOpen(false);
    setQuery('');
  }

  async function locate(onlyIfGranted = false) {
    const id = ++locationRequest.current;
    try {
      if (onlyIfGranted) {
        if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
          const perm = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
          if (id !== locationRequest.current) return;
          if (perm.state !== 'granted') {
            if (perm.state === 'denied') setStatus('denied');
            return;
          }
        } else {
          return;
        }
      }
      setStatus('busy');
      const nearby = await getNearbyCity();
      if (locationRequest.current === id) selectCity(nearby, 'auto');
    } catch (error) {
      if (locationRequest.current !== id) return;
      const code = (error as { code?: number | string })?.code;
      if (code === 1 || code === 'OS-PLUG-GLOC-0003') setStatus('denied');
      else if (code === 3 || code === 'OS-PLUG-GLOC-0010') setStatus('timeout');
      else if (code === 2 || ['OS-PLUG-GLOC-0007', 'OS-PLUG-GLOC-0009', 'OS-PLUG-GLOC-0017'].includes(String(code))) setStatus('off');
      else setStatus('failed');
    }
  }

  useEffect(() => {
    const pref = readCityPreference();
    if (pref?.mode === 'auto') {
      void locate(true);
    } else if (!pref) {
      let asked = false;
      try {
        asked = localStorage.getItem('oracle_gps_asked_v1') === '1';
      } catch {
        asked = false;
      }
      if (!asked) {
        try {
          localStorage.setItem('oracle_gps_asked_v1', '1');
        } catch {
          // ignore storage errors
        }
        if (Capacitor.isNativePlatform()) {
          void locate(false);
        } else if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
          void navigator.permissions
            .query({ name: 'geolocation' as PermissionName })
            .then((perm) => {
              if (perm.state === 'granted') void locate(false);
            })
            .catch(() => {});
        }
      }
    }
    return () => { locationRequest.current++; };
  }, []);

  const navItems: { id: VitrineTab; label: string; icon: React.ReactNode }[] = [
    { id: 'daily', label: t.navDaily, icon: <Calendar className="w-4 h-4" /> },
    { id: 'decode', label: t.navDecode, icon: <Sparkles className="w-4 h-4" /> },
    { id: 'divination', label: t.navDivination, icon: <Flame className="w-4 h-4" /> },
    { id: 'scroll', label: t.navScroll, icon: <Feather className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen h-full w-full flex items-center justify-center sm:px-4 lg:px-6 relative z-10">
      {/* Centered Museum Vitrine (Full Mobile <640, Adaptive Tablet 640-1023, Widescreen Desk >=1024) */}
      <div className="relative w-full sm:max-w-[540px] md:max-w-[780px] lg:max-w-[1360px] vitrine-frame bg-[#09090B]/92 sm:rounded-[32px] lg:rounded-[28px] sm:border sm:border-[#C8A25A]/25 shadow-[0_30px_100px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden backdrop-blur-md">
        {/* Subtle Xuan Rice-Paper SVG Grain Overlay */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#C8A25A 0.6px, transparent 0.6px), radial-gradient(#EDE6D6 0.4px, #09090B 0.4px)',
            backgroundSize: '24px 24px',
            backgroundPosition: '0 0, 12px 12px',
          }}
        />

        {/* Desktop Widescreen Museum Curator Bar (>=1024px) */}
        <header className="hidden lg:flex items-center justify-between gap-4 relative z-30 px-7 py-3 border-b border-[#C8A25A]/20 bg-[#0D0C0F]/85 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                playChiselTick();
                onChangeTab('daily');
              }}
              className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
            >
              <span className="shrink-0 w-9 h-9 rounded-lg border border-[#C8A25A]/50 bg-[#C8A25A]/12 flex items-center justify-center font-serif-cn text-base text-[#FFD97D] group-hover:border-[#FFD97D] transition-colors shadow-[0_0_16px_rgba(200,162,90,0.18)]">
                殷
              </span>
              <div>
                <div className="font-display text-sm tracking-[0.16em] text-[#EDE6D6]">
                  {t.brandTitle}
                </div>
                <div className="text-[10px] tracking-wider text-[#A89F8D] flex items-center gap-1.5">
                  <Compass className="w-3 h-3 text-[#C8A25A]" aria-hidden="true" />
                  <span>{distKm.toLocaleString(lang)} {t.kmFromAnyang}</span>
                </div>
              </div>
            </button>
          </div>

          <nav aria-label="Primary" className="flex items-center gap-1.5 rounded-full bg-[#141317]/95 border border-[#C8A25A]/25 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
            {navItems.map((item, idx) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  aria-current={active ? 'page' : undefined}
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    onChangeTab(item.id);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                    active
                      ? 'text-[#FFD97D] bg-[#C8A25A]/20 border border-[#FFD97D]/45 font-semibold shadow-[inset_0_0_12px_rgba(200,162,90,0.18)]'
                      : 'text-[#A89F8D] hover:text-[#EDE6D6] border border-transparent hover:bg-white/[0.04]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  <span className="text-[10px] font-mono opacity-45">{idx + 1}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCityOpen(true)}
              aria-label={copy.choose}
              title={city.name}
              aria-haspopup="dialog"
              aria-expanded={cityOpen}
              className="flex items-center gap-1.5 rounded-full border border-[#C8A25A]/30 bg-white/[0.03] hover:bg-[#C8A25A]/12 px-3 py-1.5 text-xs text-[#EDE6D6] cursor-pointer transition-colors max-w-[240px]"
            >
              <MapPin className="size-3.5 shrink-0 text-[#C8A25A]" />
              <span className="truncate">{!mode ? copy.demo + ' · ' + copy.example : (mode === 'auto' ? copy.nearby + ' ' : '') + city.name.split(',')[0]}</span>
              {weather?.tempC != null && (
                <span className="shrink-0 text-[#FFD97D] font-medium">
                  {Math.round(weather.tempC)}° {WEATHER_LABELS[weather.conditionKey][lang]}
                </span>
              )}
              <ChevronDown className="size-3 shrink-0 text-[#A89F8D]" aria-hidden="true" />
            </button>

            {!mode && (
              <button
                type="button"
                disabled={status === 'busy'}
                onClick={() => void locate()}
                className="rounded-full border border-[#C8A25A]/35 bg-[#C8A25A]/12 hover:bg-[#C8A25A]/22 px-2.5 py-1.5 text-xs text-[#FFD97D] cursor-pointer transition-colors"
              >
                {status === 'busy' ? copy.busy : copy.use}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                playChiselTick();
                setLangOpen(true);
              }}
              aria-label={COMMON_COPY[lang].language}
              aria-haspopup="dialog"
              aria-expanded={langOpen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-[#C8A25A]/15 border border-[#C8A25A]/30 text-xs leading-none text-[#FFD97D] font-medium cursor-pointer transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#C8A25A] shrink-0" />
              <span className="tracking-wider">{LANGUAGES.find((l) => l.code === lang)?.shortLabel || lang.toUpperCase()}</span>
              <ChevronDown className="w-3 h-3 text-[#C8A25A]/80 shrink-0" aria-hidden="true" />
            </button>

            {!isNative && (
              <button
                type="button"
                onClick={() => {
                  playChiselTick();
                  setInstallOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C8A25A]/30 bg-white/[0.03] hover:bg-[#C8A25A]/15 text-[11px] text-[#FFD97D] cursor-pointer transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#C8A25A]" aria-hidden="true" />
                <span>{INSTALL_APP_LABEL[lang].desktop}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={COMMON_COPY[lang].sound}
              aria-pressed={soundOn}
              title={`${COMMON_COPY[lang].sound} (M)`}
              className={`relative w-9 h-9 shrink-0 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                soundOn
                  ? 'bg-[#C8A25A]/20 border-[#FFD97D]/60 text-[#FFD97D]'
                  : 'bg-white/[0.03] border-white/15 text-[#756E61] hover:text-[#EDE6D6]'
              }`}
            >
              {soundOn && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border border-[#FFD97D]/60 animate-bell-wave"
                />
              )}
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Minimal Floating Top Micro-Header (<1024px Mobile Preserved) */}
        <header className="lg:hidden relative z-30 px-3 sm:px-5 pt-2 pb-1 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              onChangeTab('daily');
            }}
            className="min-w-0 flex items-center gap-2 text-left cursor-pointer group"
          >
            <span className="shrink-0 w-7 h-7 rounded-md border border-[#C8A25A]/45 bg-[#C8A25A]/10 flex items-center justify-center font-serif-cn text-sm text-[#FFD97D] group-hover:border-[#FFD97D] transition-colors">
              殷
            </span>
            <span className="truncate font-display text-xs tracking-[0.12em] text-[#EDE6D6]/90 whitespace-nowrap">
              {t.brandTitle}
            </span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isNative && (
              <button
                type="button"
                onClick={() => {
                  playChiselTick();
                  setInstallOpen(true);
                }}
                aria-label={INSTALL_APP_LABEL[lang].desktop}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#C8A25A]/12 hover:bg-[#C8A25A]/22 border border-[#C8A25A]/35 text-[11px] leading-none text-[#FFD97D] font-medium cursor-pointer transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#C8A25A] shrink-0" aria-hidden="true" />
                <span className="hidden min-[360px]:inline">{INSTALL_APP_LABEL[lang].mobile}</span>
              </button>
            )}

            {/* Compact Language Pill -> Opens Full Obsidian-Gold Drawer */}
            <button
              type="button"
              onClick={() => {
                playChiselTick();
                setLangOpen(true);
              }}
              aria-label={COMMON_COPY[lang].language}
              aria-haspopup="dialog"
              aria-expanded={langOpen}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-[#C8A25A]/15 border border-[#C8A25A]/30 text-[11px] leading-none text-[#FFD97D] font-medium cursor-pointer transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#C8A25A] shrink-0" />
              <span className="tracking-wider">{LANGUAGES.find((l) => l.code === lang)?.shortLabel || lang.toUpperCase()}</span>
              <ChevronDown className="w-3 h-3 text-[#C8A25A]/80 shrink-0" aria-hidden="true" />
            </button>

            {/* Soundscape Toggle with Bronze Bell Wave Pulse */}
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={COMMON_COPY[lang].sound}
              aria-pressed={soundOn}
              className={`relative w-10 h-10 shrink-0 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                soundOn
                  ? 'bg-[#C8A25A]/20 border-[#FFD97D]/60 text-[#FFD97D]'
                  : 'bg-white/[0.03] border-white/15 text-[#756E61]'
              }`}
            >
              {soundOn && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border border-[#FFD97D]/60 animate-bell-wave"
                />
              )}
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
          <div className="col-span-2 flex items-center gap-2 min-w-0 text-xs">
            <button type="button" onClick={() => setCityOpen(true)} aria-label={copy.choose}
              title={city.name} aria-haspopup="dialog" aria-expanded={cityOpen} className="flex min-w-0 flex-1 items-center gap-1 rounded-lg border border-[#C8A25A]/30 px-2 py-2 text-left">
              <MapPin className="size-3 shrink-0 text-[#C8A25A]" />
              <span className="truncate">{!mode ? copy.demo + ' · ' + copy.example : (mode === 'auto' ? copy.nearby + ' ' : '') + city.name.split(',')[0]}</span>
              {weather?.tempC != null && <span className="shrink-0 text-[#FFD97D]">{Math.round(weather.tempC)}° {WEATHER_LABELS[weather.conditionKey][lang]}</span>}
              <ChevronDown className="ml-auto size-3 shrink-0" aria-hidden="true" />
            </button>
            {!mode && <button type="button" disabled={status === 'busy'} onClick={() => void locate()}
              className="shrink-0 py-2 text-[#FFD97D]">{status === 'busy' ? copy.busy : copy.use}</button>}
          </div>
          {status && !cityOpen && (
            <button
              type="button"
              role="status"
              onClick={() => {
                if (status !== 'busy') setCityOpen(true);
              }}
              className="col-span-2 text-left text-xs text-[#FFD97D] underline decoration-[#C8A25A]/45 cursor-pointer"
            >
              {copy[status]}
            </button>
          )}
        </header>

        {/* Main Scrollable Exhibit Stage with Monet Smoke-Dissolve Transitions */}
        <main ref={mainRef} className="relative z-10 min-h-0 flex-1 flex flex-col overflow-y-auto overflow-x-hidden px-3.5 sm:px-5 md:px-6 lg:px-7 lg:py-5 pb-2 pt-1 no-scrollbar lg:museum-scroll">
          {soundOn && audioStatus.phase === 'loading' && (
            <div role="status" className="mb-2 rounded-lg border border-[#C8A25A]/25 bg-[#141316]/90 px-3 py-1.5 text-[11px] text-[#C8A25A]">
              {lang === 'zh' ? '音律正在加载（弱网将自动切换轻量循环）…' : 'Buffering soundscape…'}
            </div>
          )}
          {soundOn && audioStatus.phase === 'error' && (
            <button
              type="button"
              role="status"
              onClick={() => retryAmbientSoundscape(weather)}
              className="mb-2 rounded-lg border border-[#E87A3E]/40 bg-[#1A1310]/90 px-3 py-1.5 text-left text-[11px] text-[#FFB38A] underline cursor-pointer"
            >
              {lang === 'zh' ? '当前浏览器拦截了声音播放 · 点此重试' : 'Audio blocked by browser · Tap to retry'}
            </button>
          )}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, filter: 'blur(10px)', y: 8 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, filter: 'blur(10px)', y: -6 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full flex-1 shrink-0 flex flex-col"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Floating Palace-Museum Style Symbolic Dock (<1024px Mobile Only) */}
        <nav className="lg:hidden relative shrink-0 z-30 py-2 px-2 bg-gradient-to-t from-[#070709] via-[#070709]/92 to-transparent pointer-events-none">
          <div className="pointer-events-auto mx-auto grid grid-cols-4 items-stretch rounded-full bg-[#121114]/85 backdrop-blur-xl border border-[#C8A25A]/25 px-2 py-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.85)]">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  aria-current={active ? 'page' : undefined}
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    onChangeTab(item.id);
                  }}
                  className={`flex flex-col items-center min-w-0 justify-center gap-0.5 px-0.5 py-1.5 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'text-[#FFD97D] bg-[#C8A25A]/15 shadow-[inset_0_0_12px_rgba(200,162,90,0.2)]'
                      : 'text-[#8F8778] hover:text-[#EDE6D6]'
                  }`}
                >
                  {item.icon}
                  <span className="text-[10px] leading-tight break-words">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Obsidian-Gold Language Selection Drawer */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  role="dialog"
                  aria-modal="true"
                  aria-label={COMMON_COPY[lang].language}
                  style={{
                    paddingTop: 'max(1rem, env(safe-area-inset-top, 0px))',
                    paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
                  }}
                  onClick={() => setLangOpen(false)}
                  className="fixed inset-0 z-[105] bg-black/82 backdrop-blur-md flex items-end sm:items-center justify-center px-3"
                >
                  <motion.div
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 24, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-[390px] rounded-2xl border border-[#C8A25A]/45 bg-[#121114] p-4 shadow-2xl space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-[#C8A25A]/20 pb-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD97D]">
                        <Globe className="w-4 h-4 text-[#C8A25A]" />
                        <span>{COMMON_COPY[lang].language}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLangOpen(false)}
                        aria-label={COMMON_COPY[lang].close}
                        className="p-1.5 rounded-full bg-white/5 text-[#A89F8D] hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {LANGUAGES.map((l) => {
                        const selected = l.code === lang;
                        return (
                          <button
                            key={l.code}
                            type="button"
                            onClick={() => {
                              playChiselTick();
                              onChangeLang(l.code);
                              setLangOpen(false);
                            }}
                            className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm border transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#FFD97D]/60 bg-[#C8A25A]/20 text-[#FFD97D] font-semibold'
                                : 'border-white/5 bg-white/[0.03] text-[#EDE6D6] hover:border-[#C8A25A]/35 hover:bg-[#C8A25A]/10'
                            }`}
                          >
                            <span>{l.label}</span>
                            <span className="flex items-center gap-2 text-[11px] font-mono text-[#A89F8D]">
                              <span>{l.shortLabel}</span>
                              {selected && <Check className="w-3.5 h-3.5 text-[#FFD97D]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}

        {/* Global Free-Input City Modal */}
        <AnimatePresence>
          {cityOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog" aria-modal="true" aria-label={copy.choose}
              onClick={() => setCityOpen(false)}
              className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md p-5 flex flex-col lg:items-center lg:justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col flex-1 min-h-0 w-full lg:flex-none lg:max-w-[540px] lg:max-h-[72vh] lg:rounded-2xl lg:border lg:border-[#C8A25A]/45 lg:bg-[#121114] lg:p-5 lg:shadow-2xl"
              >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C8A25A]">
                  <Compass className="w-4 h-4" />
                  <span>{distKm.toLocaleString(lang)} {t.kmFromAnyang}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCityOpen(false)}
                  aria-label={COMMON_COPY[lang].close}
                  className="p-1.5 rounded-full bg-white/5 text-[#A89F8D] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-2">
                <div className="relative min-w-0 flex-1">
                  <Search className="w-4 h-4 text-[#8F8778] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.citySearchPlaceholder}
                    className="w-full bg-[#131216] border border-[#C8A25A]/35 focus:border-[#FFD97D] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#EDE6D6] outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => void locate()} disabled={status === 'busy'}
                  className="px-3.5 rounded-xl bg-[#C8A25A]/20 border border-[#C8A25A]/45 text-xs text-[#FFD97D] font-medium cursor-pointer"
                >
                  {status === 'busy' ? copy.busy : copy.use}
                </button>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto space-y-1.5 museum-scroll">
                {status && <p role="status" className="text-sm text-[#FFD97D]">{copy[status]}</p>}
                {searchFailed && <p role="status">{copy.offline}</p>}
                {!searchFailed && !searching && query.trim().length >= 2 && !results.length && <p role="status">{copy.empty}</p>}
                {searching && (
                  <div className="text-xs text-[#8F8778] py-3 text-center">{COMMON_COPY[lang].searchingCities}</div>
                )}
                {(query.trim().length < 2 || searchFailed ? GLOBAL_CITIES : results).map((c) => (
                  <button
                    key={`${c.name}-${c.lat}`}
                    type="button"
                    onClick={() => {
                      playChiselTick();
                      selectCity(c, 'manual');
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-[#C8A25A]/15 border border-white/5 hover:border-[#C8A25A]/40 flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="text-sm text-[#EDE6D6]">{cityName(c, lang)}</span>
                    <span className="text-[11px] font-mono text-[#8F8778]">
                      {getDistanceToAnyangKm(c.lat, c.lng).toLocaleString()} km
                    </span>
                  </button>
                ))}
              </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cross-Platform App & APK Install Center */}
        <InstallAppModal open={installOpen} lang={lang} onClose={() => setInstallOpen(false)} />
      </div>
    </div>
  );
};
