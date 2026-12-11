import React, { useState } from 'react';
import { Calendar, Compass, Feather, Flame, Globe, MapPin, Search, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LANGUAGES, UI_TEXT } from '../data/i18n';
import { COMMON_COPY } from '../data/commonCopy';
import { getDistanceToAnyangKm, GLOBAL_CITIES } from '../data/semanticHub';
import { CityLocation, LangCode, WeatherSnapshot } from '../types/oracle';
import { searchGlobalCities, WEATHER_LABELS } from '../utils/geoAndIntent';
import { playChiselTick } from '../utils/audioAndExport';

export type VitrineTab = 'daily' | 'decode' | 'divination' | 'scroll';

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
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityLocation[]>([]);
  const [searching, setSearching] = useState(false);

  const distKm = getDistanceToAnyangKm(city.lat, city.lng);

  const handleCitySearch = async (val: string) => {
    setQuery(val);
    if (val.trim().length < 2) {
      setResults([]);
      return;
    }
    setSearching(true);
    const list = await searchGlobalCities(val);
    setResults(list);
    setSearching(false);
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChangeCity({
          name: `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setCityOpen(false);
      },
      () => {}
    );
  };

  const navItems: { id: VitrineTab; label: string; icon: React.ReactNode }[] = [
    { id: 'daily', label: t.navDaily, icon: <Calendar className="w-4 h-4" /> },
    { id: 'decode', label: t.navDecode, icon: <Sparkles className="w-4 h-4" /> },
    { id: 'divination', label: t.navDivination, icon: <Flame className="w-4 h-4" /> },
    { id: 'scroll', label: t.navScroll, icon: <Feather className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center sm:py-5 sm:px-4 relative z-10">
      {/* Centered 9:16 Handheld Museum Vitrine */}
      <div className="relative w-full sm:max-w-[430px] h-[100dvh] sm:h-[min(860px,93dvh)] bg-[#09090B]/92 sm:rounded-[34px] sm:border sm:border-[#C8A25A]/25 shadow-[0_30px_100px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden backdrop-blur-md">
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

        {/* Minimal Floating Top Micro-Header */}
        <header className="relative z-30 px-5 pt-4 pb-2 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playChiselTick();
              onChangeTab('daily');
            }}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <span className="w-7 h-7 rounded-md border border-[#C8A25A]/45 bg-[#C8A25A]/10 flex items-center justify-center font-serif-cn text-sm text-[#FFD97D] group-hover:border-[#FFD97D] transition-colors">
              殷
            </span>
            <span className="font-display text-xs tracking-[0.2em] text-[#EDE6D6]/90 whitespace-nowrap">
              {t.brandTitle}
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            {/* Global Free City + Live Weather Pill */}
            <button
              type="button"
              onClick={() => {
                playChiselTick();
                setCityOpen(true);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-[#C8A25A]/15 border border-[#C8A25A]/25 text-[11px] text-[#D6CEBE] max-w-[155px] cursor-pointer transition-colors"
            >
              <MapPin className="w-3 h-3 text-[#C8A25A] shrink-0" />
              <span className="truncate">{city.name.split(',')[0]}</span>
              {weather?.tempC !== null && weather?.tempC !== undefined && (
                <span className="text-[#FFD97D]/90 shrink-0 whitespace-nowrap">
                  · {Math.round(weather.tempC)}° {WEATHER_LABELS[weather.conditionKey][lang]}
                </span>
              )}
            </button>

            {/* 6-Language Switcher */}
            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.04] border border-[#C8A25A]/25 text-[11px] leading-none">
              <Globe className="w-3 h-3 text-[#C8A25A] shrink-0" />
              <select
                aria-label={COMMON_COPY[lang].language}
                value={lang}
                onChange={(e) => {
                  playChiselTick();
                  onChangeLang(e.target.value as LangCode);
                }}
                className="bg-transparent text-[#FFD97D] font-medium outline-none cursor-pointer leading-none py-0.5 whitespace-nowrap"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-[#111013] text-[#EDE6D6]">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Soundscape Toggle */}
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={COMMON_COPY[lang].sound}
              className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                soundOn
                  ? 'bg-[#C8A25A]/20 border-[#FFD97D]/50 text-[#FFD97D]'
                  : 'bg-white/[0.03] border-white/15 text-[#756E61]'
              }`}
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </header>

        {/* Main Scrollable Exhibit Stage with Monet Smoke-Dissolve Transitions */}
        <main className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden px-5 pb-24 pt-1 no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, filter: 'blur(10px)', y: 8 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, filter: 'blur(10px)', y: -6 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Floating Palace-Museum Style Symbolic Dock */}
        <nav className="absolute bottom-0 inset-x-0 z-30 pt-6 pb-4 px-6 bg-gradient-to-t from-[#070709] via-[#070709]/92 to-transparent pointer-events-none">
          <div className="pointer-events-auto mx-auto flex items-center justify-around rounded-full bg-[#121114]/85 backdrop-blur-xl border border-[#C8A25A]/25 px-2 py-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.85)]">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    onChangeTab(item.id);
                  }}
                  className={`flex flex-col items-center gap-0.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'text-[#FFD97D] bg-[#C8A25A]/15 shadow-[inset_0_0_12px_rgba(200,162,90,0.2)]'
                      : 'text-[#8F8778] hover:text-[#EDE6D6]'
                  }`}
                >
                  {item.icon}
                  <span className="text-[10px] tracking-wider">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Global Free-Input City Modal */}
        <AnimatePresence>
          {cityOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md p-5 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C8A25A]">
                  <Compass className="w-4 h-4" />
                  <span>{distKm.toLocaleString()} {t.kmFromAnyang}</span>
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
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#8F8778] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => handleCitySearch(e.target.value)}
                    placeholder={t.citySearchPlaceholder}
                    autoFocus
                    className="w-full bg-[#131216] border border-[#C8A25A]/35 focus:border-[#FFD97D] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#EDE6D6] outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleUseGps}
                  className="px-3.5 rounded-xl bg-[#C8A25A]/20 border border-[#C8A25A]/45 text-xs text-[#FFD97D] font-medium cursor-pointer"
                >
                  {t.useGps}
                </button>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto space-y-1.5">
                {searching && (
                  <div className="text-xs text-[#8F8778] py-3 text-center">{COMMON_COPY[lang].searchingCities}</div>
                )}
                {(results.length > 0 ? results : GLOBAL_CITIES).map((c) => (
                  <button
                    key={`${c.name}-${c.lat}`}
                    type="button"
                    onClick={() => {
                      playChiselTick();
                      onChangeCity(c);
                      setCityOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-[#C8A25A]/15 border border-white/5 hover:border-[#C8A25A]/40 flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="text-sm text-[#EDE6D6]">{c.name}</span>
                    <span className="text-[11px] font-mono text-[#8F8778]">
                      {getDistanceToAnyangKm(c.lat, c.lng).toLocaleString()} km
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
