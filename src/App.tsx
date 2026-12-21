import { ComponentType, lazy, Suspense, useEffect, useMemo, useState } from 'react';
import oracleCorpusData from './data/oracleCorpus.json';
import { LANGUAGES } from './data/i18n';
import { readCityPreference, cityName, ANYANG } from './utils/cityLocation';
import { COMMON_COPY } from './data/commonCopy';
import { CityLocation, LangCode, OracleGlyph, WeatherSnapshot } from './types/oracle';
import { fetchCachedWeather } from './utils/geoAndIntent';
import { setSoundEnabled, startAmbientSoundscape, stopAmbientSoundscape, updateAmbientWeather } from './utils/audioAndExport';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { ArchaeologyCursor } from './components/ArchaeologyCursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { UpdatePromptBanner } from './components/UpdatePromptBanner';
import { ExportPreviewModal } from './components/ExportPreviewModal';
import { MobileVitrineShell, VitrineTab } from './components/MobileVitrineShell';
import { DailyOracleStage } from './components/DailyOracleStage';
import { checkForAppUpdate, getCurrentAppVersion, RemoteReleaseInfo } from './utils/appUpdater';

function lazyWithRetry<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        return await loader();
      } catch (err) {
        lastError = err;
        await new Promise((resolve) => window.setTimeout(resolve, 700 * (attempt + 1)));
      }
    }
    throw lastError;
  });
}

const loadDecoder = () => import('./components/DecoderStage').then(({ DecoderStage }) => ({ default: DecoderStage }));
const loadDivination = () => import('./components/DivinationStage').then(({ DivinationStage }) => ({ default: DivinationStage }));
const loadScroll = () => import('./components/ScrollJournalStage').then(({ ScrollJournalStage }) => ({ default: ScrollJournalStage }));

const DecoderStage = lazyWithRetry(loadDecoder);
const DivinationStage = lazyWithRetry(loadDivination);
const ScrollJournalStage = lazyWithRetry(loadScroll);

function StageLoadingFallback({ lang }: { lang: LangCode }) {
  return (
    <div className="h-[55dvh] flex flex-col items-center justify-center text-center gap-4">
      <div className="relative w-14 h-14 rounded-2xl border border-[#C8A25A]/50 bg-[#C8A25A]/10 flex items-center justify-center shadow-[0_0_28px_rgba(200,162,90,0.2)]">
        <span className="font-serif-cn text-2xl text-[#FFD97D] animate-pulse">殷</span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl border border-[#FFD97D]/45 animate-bell-wave"
        />
      </div>
      <div className="text-[11px] tracking-[0.24em] uppercase text-[#C8A25A]">
        {COMMON_COPY[lang].loadingGlyphs}
      </div>
    </div>
  );
}

export function App() {
  const [lang, setLang] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem('oracle-language');
      const langs = Array.isArray(navigator.languages) ? navigator.languages : [navigator.language];
      const choices = [saved, ...langs];
      for (const choice of choices) {
        const match = LANGUAGES.find(({ code }) => code === choice?.split('-')[0]);
        if (match) return match.code;
      }
    } catch {
      // fallback cleanly if storage or navigator.languages fails in restricted WebView
    }
    return 'en';
  });
  const [tab, setTab] = useState<VitrineTab>('daily');
  const corpus = oracleCorpusData as OracleGlyph[];
  const [soundOn, setSoundOn] = useState(false);
  const [storedCity, setCity] = useState<CityLocation>(() => readCityPreference()?.city ?? ANYANG);
  const city = useMemo(() => ({ ...storedCity, name: cityName(storedCity, lang) }), [storedCity, lang]);
  const [weather, setWeather] = useState<WeatherSnapshot | null>(null);
  const [openJournalDate, setOpenJournalDate] = useState<string | null>(null);
  const [availableUpdate, setAvailableUpdate] = useState<RemoteReleaseInfo | null>(null);

  useEffect(() => {
    (window as unknown as { __ORACLE_BOOT_OK?: boolean }).__ORACLE_BOOT_OK = true;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('oracle-language', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDecoder().catch(() => {});
      void loadDivination().catch(() => {});
      void loadScroll().catch(() => {});
    }, 4500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;
    setWeather(null);
    fetchCachedWeather(city.lat, city.lng).then((snap) => {
      if (active) setWeather(snap);
    });
    return () => {
      active = false;
    };
  }, [city.lat, city.lng]);

  const corpusMap = useMemo(() => {
    const map = new Map<string, OracleGlyph>();
    for (const item of corpus) {
      if (item.char && !map.has(item.char)) {
        map.set(item.char, item);
      }
    }
    return map;
  }, [corpus]);

  useEffect(() => {
    updateAmbientWeather(weather);
  }, [weather]);

  useEffect(() => {
    let active = true;
    const runCheck = () => {
      checkForAppUpdate(lang).then((res) => {
        if (active && res) setAvailableUpdate(res);
      });
    };
    runCheck();
    const onVisible = () => {
      if (document.visibilityState === 'visible') runCheck();
    };
    const onSwUpdate = () => {
      if (active) {
        setAvailableUpdate({
          version: `${getCurrentAppVersion()}+`,
          notes: [],
          source: 'sw',
        });
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('oracle-sw-update', onSwUpdate);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('oracle-sw-update', onSwUpdate);
    };
  }, [lang]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(true); // keep interaction SFX ready; toggle ambient bowl/wind drone
    if (next) {
      startAmbientSoundscape(weather);
    } else {
      stopAmbientSoundscape();
    }
  };

  return (
    <div className="min-h-screen h-full bg-[#070709] text-[#EDE6D6] relative overflow-hidden">
      {/* Monet 100-inspired Interactive Gold-Sand & Ember Particle Field */}
      <AtmosphereCanvas weather={weather} />

      {/* Awwwards Archaeological Torchlight Loupe Cursor */}
      <ArchaeologyCursor />

      {/* Universal Export Preview & Native Save Modal */}
      <ExportPreviewModal lang={lang} />

      {/* Palace-Museum Inspired 9:16 Vitrine Shell */}
      <MobileVitrineShell
        lang={lang}
        onChangeLang={setLang}
        tab={tab}
        onChangeTab={setTab}
        city={city}
        onChangeCity={setCity}
        weather={weather}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
      >
        {availableUpdate && (
          <UpdatePromptBanner
            update={availableUpdate}
            lang={lang}
            onClose={() => setAvailableUpdate(null)}
          />
        )}
        {tab === 'daily' && (
          <DailyOracleStage
            lang={lang}
            corpusMap={corpusMap}
            city={city}
            weather={weather}
            onJumpToPyromancy={() => setTab('divination')}
            onJumpToScroll={() => setTab('scroll')}
            onJumpToJournalDate={(dateKey) => {
              setOpenJournalDate(dateKey);
              setTab('scroll');
            }}
          />
        )}
        {tab === 'decode' && (
          <ErrorBoundary key="decode">
            <Suspense fallback={<StageLoadingFallback lang={lang} />}>
              <DecoderStage lang={lang} corpusMap={corpusMap} city={city} />
            </Suspense>
          </ErrorBoundary>
        )}
        {tab === 'divination' && (
          <ErrorBoundary key="divination">
            <Suspense fallback={<StageLoadingFallback lang={lang} />}>
              <DivinationStage lang={lang} city={city} weather={weather} />
            </Suspense>
          </ErrorBoundary>
        )}
        {tab === 'scroll' && (
          <ErrorBoundary key="scroll">
            <Suspense fallback={<StageLoadingFallback lang={lang} />}>
              <ScrollJournalStage
                lang={lang}
                corpusMap={corpusMap}
                city={city}
                weather={weather}
                openCalendarDate={openJournalDate}
                onConsumeOpenDate={() => setOpenJournalDate(null)}
              />
            </Suspense>
          </ErrorBoundary>
        )}
      </MobileVitrineShell>
    </div>
  );
}

export default App;
