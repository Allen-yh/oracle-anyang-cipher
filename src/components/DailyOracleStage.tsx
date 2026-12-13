import { exhibitLabel } from '../data/exhibitLabels';
import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, CalendarDays, ChevronLeft, ChevronRight, Clock, Compass, Eye, Landmark, Lock, MapPin, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getCategoryLabel, getGanZhiDate, getTodaysArtifact } from '../data/dailyCurated';
import { UI_TEXT } from '../data/i18n';
import { COMMON_COPY } from '../data/commonCopy';
import { getDistanceToAnyangKm } from '../data/semanticHub';
import { CityLocation, LangCode, OracleGlyph, WeatherSnapshot } from '../types/oracle';
import { playChiselTick, playPageDissolve, playRitualClimax } from '../utils/audioAndExport';
import { formatDateKey, listDiaryEntriesByDate } from '../utils/diaryArchive';
import { getLocationTime } from '../utils/geoAndIntent';
import { findGlyphByChar } from '../utils/oracleEngine';
import { AmbientVideoLayer } from './AmbientVideoLayer';
import { OracleGlyphSvg } from './OracleGlyphSvg';

interface DailyOracleStageProps {
  lang: LangCode;
  corpusMap: Map<string, OracleGlyph>;
  city: CityLocation;
  weather: WeatherSnapshot | null;
  onJumpToPyromancy: () => void;
  onJumpToJournalDate?: (dateKey: string) => void;
}

const DAILY_EXTRA_COPY: Record<
  LangCode,
  {
    archiveBtn: string;
    calendarTitle: string;
    backToToday: string;
    storyLabel: string;
    otherDaysLabel: string;
    prevDay: string;
    nextDay: string;
    sealedLabel: string;
    sealedHint: string;
    unlockCountdown: (h: number, m: number) => string;
  }
> = {
  zh: {
    archiveBtn: '日历回看',
    calendarTitle: '每日殷契 · 逐日启封日历',
    backToToday: '回到今日',
    storyLabel: '今日安阳 · 重器与故事精讲',
    otherDaysLabel: '往期日签回看（未到日期青铜封印）',
    prevDay: '前一日',
    nextDay: '后一日',
    sealedLabel: '未启',
    sealedHint: '此时辰未至，当地零点后开启新篇章',
    unlockCountdown: (h, m) => `距当地明晨 00:00 下一章启封还剩 ${h} 小时 ${m} 分`,
  },
  en: {
    archiveBtn: 'Calendar',
    calendarTitle: 'Daily Archive · Anyang Calendar',
    backToToday: 'Today',
    storyLabel: 'Featured Anyang Relic & Story',
    otherDaysLabel: 'Past Days (Upcoming chapters remain sealed)',
    prevDay: 'Prev Day',
    nextDay: 'Next Day',
    sealedLabel: 'Sealed',
    sealedHint: 'Future chapter — unlocks at local midnight',
    unlockCountdown: (h, m) => `Next chapter unlocks at local midnight in ${h}h ${m}m`,
  },
  fr: {
    archiveBtn: 'Calendrier',
    calendarTitle: 'Archives · Calendrier d’Anyang',
    backToToday: 'Aujourd’hui',
    storyLabel: 'Trésor & Récit d’Anyang du Jour',
    otherDaysLabel: 'Jours passés (À venir scellés)',
    prevDay: 'Préc.',
    nextDay: 'Suiv.',
    sealedLabel: 'Scellé',
    sealedHint: 'Chapitre futur — débloqué à minuit locale',
    unlockCountdown: (h, m) => `Prochain chapitre à minuit locale dans ${h}h ${m}m`,
  },
  de: {
    archiveBtn: 'Kalender',
    calendarTitle: 'Tagesarchiv · Anyang-Kalender',
    backToToday: 'Heute',
    storyLabel: 'Schatz & Geschichte aus Anyang',
    otherDaysLabel: 'Vergangene Tage (Zukunft versiegelt)',
    prevDay: 'Vorheriger',
    nextDay: 'Nächster',
    sealedLabel: 'Versiegelt',
    sealedHint: 'Zukünftiges Kapitel — öffnet um Mitternacht',
    unlockCountdown: (h, m) => `Nächstes Kapitel um Mitternacht in ${h} Std. ${m} Min.`,
  },
  es: {
    archiveBtn: 'Calendario',
    calendarTitle: 'Archivo · Calendario de Anyang',
    backToToday: 'Hoy',
    storyLabel: 'Reliquia y Relato de Anyang',
    otherDaysLabel: 'Días anteriores (Futuro sellado)',
    prevDay: 'Anterior',
    nextDay: 'Siguiente',
    sealedLabel: 'Sellado',
    sealedHint: 'Capítulo futuro — se abre a medianoche local',
    unlockCountdown: (h, m) => `Próximo capítulo a medianoche local en ${h}h ${m}m`,
  },
  ja: {
    archiveBtn: '暦で振り返る',
    calendarTitle: '毎日殷契 · 逐日開封カレンダー',
    backToToday: '今日に戻る',
    storyLabel: '本日の安陽・国宝と歴史物語',
    otherDaysLabel: '過去の記録（未来の日付は封印中）',
    prevDay: '前日',
    nextDay: '翌日',
    sealedLabel: '封印',
    sealedHint: '現地時間0時に新しい章が開きます',
    unlockCountdown: (h, m) => `現地時間0時の次章開封まであと ${h}時間${m}分`,
  },
  ru: {
    archiveBtn: 'Календарь',
    calendarTitle: 'Ежедневный Иньци · Календарь Аньяна',
    backToToday: 'Сегодня',
    storyLabel: 'Артефакт и история дня из Аньяна',
    otherDaysLabel: 'Прошлые дни (будущие главы под печатью)',
    prevDay: 'Назад',
    nextDay: 'Вперёд',
    sealedLabel: 'Скрыто',
    sealedHint: 'Будущая глава откроется в местную полночь',
    unlockCountdown: (h, m) => `Новая глава откроется в полночь через ${h} ч ${m} мин`,
  },
};

function compareYMD(a: Date, b: Date): number {
  const va = a.getFullYear() * 10000 + (a.getMonth() + 1) * 100 + a.getDate();
  const vb = b.getFullYear() * 10000 + (b.getMonth() + 1) * 100 + b.getDate();
  return va - vb;
}

export const DailyOracleStage: React.FC<DailyOracleStageProps> = ({
  lang,
  corpusMap,
  city,
  weather,
  onJumpToPyromancy,
  onJumpToJournalDate,
}) => {
  const t = UI_TEXT[lang];
  const extra = DAILY_EXTRA_COPY[lang];

  // Live location-timezone clock so "today" & calendar lock obey the user's selected/GPS timezone
  const [tickNow, setTickNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setTickNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const locTime = useMemo(() => getLocationTime(city, weather, tickNow), [city, weather, tickNow]);
  const localToday = useMemo(
    () => new Date(locTime.year, locTime.month - 1, locTime.day),
    [locTime.year, locTime.month, locTime.day]
  );

  const [selectedDate, setSelectedDate] = useState<Date>(localToday);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>({
    year: locTime.year,
    month: locTime.month - 1,
  });
  const [revealed, setRevealed] = useState(false);
  const [showRubbing, setShowRubbing] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [sealedNotice, setSealedNotice] = useState(false);
  const [dayJournalCount, setDayJournalCount] = useState(0);

  const selectedDateKey = formatDateKey(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    selectedDate.getDate()
  );

  useEffect(() => {
    let cancelled = false;
    listDiaryEntriesByDate(selectedDateKey).then((rows) => {
      if (!cancelled) setDayJournalCount(rows.length);
    });
    return () => {
      cancelled = true;
    };
  }, [selectedDateKey, revealed]);

  // Sync & clamp when city/timezone changes so a future date in the new timezone is never exposed
  useEffect(() => {
    setSelectedDate((prev) => (compareYMD(prev, localToday) > 0 ? localToday : prev));
    setViewMonth((prev) => {
      const ymPrev = prev.year * 12 + prev.month;
      const ymToday = localToday.getFullYear() * 12 + localToday.getMonth();
      return ymPrev > ymToday ? { year: localToday.getFullYear(), month: localToday.getMonth() } : prev;
    });
  }, [localToday]);

  // Also reset to today whenever user changes city explicitly
  useEffect(() => {
    setSelectedDate(localToday);
    setViewMonth({ year: localToday.getFullYear(), month: localToday.getMonth() });
    setShowRubbing(false);
  }, [city.lat, city.lng]); // eslint-disable-line react-hooks/exhaustive-deps

  const cal = getGanZhiDate(selectedDate, lang);
  const entry = getTodaysArtifact(selectedDate);
  const glyph = findGlyphByChar(corpusMap, entry.char);
  const distKm = getDistanceToAnyangKm(city.lat, city.lng);

  const isToday = compareYMD(selectedDate, localToday) === 0;
  const canGoNextDay = compareYMD(selectedDate, localToday) < 0;
  const canGoNextMonth = viewMonth.year * 12 + viewMonth.month < localToday.getFullYear() * 12 + localToday.getMonth();

  const countdownHours = Math.floor(locTime.msUntilMidnight / 3600000);
  const countdownMins = Math.floor((locTime.msUntilMidnight % 3600000) / 60000);

  const daysInViewMonth = useMemo(() => {
    const count = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
    return Array.from({ length: count }, (_, idx) => {
      const d = new Date(viewMonth.year, viewMonth.month, idx + 1);
      const isFuture = compareYMD(d, localToday) > 0;
      return {
        day: idx + 1,
        date: d,
        isFuture,
        artifact: isFuture ? null : getTodaysArtifact(d),
      };
    });
  }, [viewMonth.year, viewMonth.month, localToday]);

  const shiftDay = (delta: number) => {
    const candidate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + delta);
    if (compareYMD(candidate, localToday) > 0) {
      setSealedNotice(true);
      window.setTimeout(() => setSealedNotice(false), 2200);
      return;
    }
    playChiselTick();
    setShowRubbing(false);
    setSelectedDate(candidate);
    setViewMonth({ year: candidate.getFullYear(), month: candidate.getMonth() });
  };

  const shiftMonth = (delta: number) => {
    const nextDate = new Date(viewMonth.year, viewMonth.month + delta, 1);
    const ymNext = nextDate.getFullYear() * 12 + nextDate.getMonth();
    const ymToday = localToday.getFullYear() * 12 + localToday.getMonth();
    if (ymNext > ymToday) return;
    playChiselTick();
    setViewMonth({ year: nextDate.getFullYear(), month: nextDate.getMonth() });
  };

  const viewCalHeader = getGanZhiDate(new Date(viewMonth.year, viewMonth.month, 1), lang);

  return (
    <div className="flex-1 min-h-full flex flex-col relative">
      <AnimatePresence mode="wait">
        {!revealed ? (
          /* Cover: Palace-Museum Style Hollowed Calendar Peeking Video/Bone Texture */
          <motion.div
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1 min-h-full rounded-[26px] overflow-hidden border border-[#C8A25A]/25 flex flex-col items-center justify-between py-6 px-5 lg:py-8 lg:px-10 bg-[#070709]"
          >
            <AmbientVideoLayer
              src="./videos/daily-cover.mp4"
              fallbackImage="./assets/tortoise-plastron.jpg"
              opacityClass="opacity-45"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#070709_82%)] pointer-events-none" />

            {/* Top Row: Tag + Local Timezone Clock + Calendar Lookback Trigger */}
            <div className="relative z-10 w-full flex items-start justify-between gap-2">
              <div className="text-left space-y-1">
                <div className="text-[10px] tracking-[0.28em] uppercase text-[#C8A25A]">
                  {t.dailyTag}
                </div>
                <div className="text-xs text-[#A89F8D]">{cal.solarTerm[lang]}</div>
                <div className="inline-flex items-center gap-1 text-[10px] font-mono text-[#FFD97D]/85">
                  <Clock className="w-3 h-3 text-[#C8A25A]" aria-hidden="true" />
                  <span>
                    {city.name.split(',')[0]} · {locTime.timeStr} ({locTime.timezoneLabel})
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  playChiselTick();
                  setCalendarOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A25A]/40 bg-black/65 hover:bg-[#C8A25A]/20 px-3 py-1.5 text-[11px] text-[#FFD97D] backdrop-blur-md cursor-pointer transition-colors shrink-0"
              >
                <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                {extra.archiveBtn}
              </button>
            </div>

            {/* Hollowed-out Gold Outline Numerals (每日故宫灵感) */}
            <button
              type="button"
              data-cursor="loupe"
              onClick={() => {
                playPageDissolve();
                playRitualClimax();
                setRevealed(true);
              }}
              className="relative z-10 group flex flex-col items-center justify-center cursor-pointer py-2 my-auto"
            >
              <div className="text-xs tracking-[0.4em] text-[#C8A25A]/90 uppercase mb-2">
                {cal.monthLabel} · {cal.ganZhi}
              </div>
              <div
                className="font-display text-[124px] sm:text-[140px] lg:text-[184px] leading-none font-bold select-none transition-transform duration-700 group-hover:scale-[1.03]"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1.45px rgba(232, 198, 126, 0.86)',
                  textShadow: '0 0 42px rgba(200, 162, 90, 0.22)',
                }}
              >
                {cal.dayNum}
              </div>
              <div className="mt-3 font-serif-cn text-base sm:text-lg lg:text-xl tracking-[0.25em] text-[#FFD97D]/95">
                {entry.char} · {entry.title[lang].split('·').pop()?.trim()}
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#C8A25A]/25 bg-black/45 px-3 py-0.5 text-[10px] tracking-[0.16em] text-[#C8A25A]/90">
                <span>{getCategoryLabel(entry.category, lang)}</span>
                <span>·</span>
                <span>{exhibitLabel(entry.pit, lang)}</span>
              </div>
              <p className="mt-3 max-w-[270px] lg:max-w-[540px] text-center font-editorial text-xs lg:text-sm leading-relaxed text-[#D7C6A5]/85 line-clamp-2">
                {entry.reflection[lang]}
              </p>
            </button>

            {/* Bottom CTA */}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playPageDissolve();
                  playRitualClimax();
                  setRevealed(true);
                }}
                className="px-7 py-2.5 rounded-full border border-[#C8A25A]/50 bg-[#0B0B0D]/80 hover:bg-[#C8A25A]/20 text-xs tracking-[0.22em] uppercase text-[#FFD97D] backdrop-blur-md transition-all cursor-pointer shadow-[0_0_24px_rgba(200,162,90,0.15)]"
              >
                {t.revealToday}
              </button>
              <span className="text-[10px] text-[#756E61] tracking-wider">
                {distKm.toLocaleString(lang)} {t.kmFromAnyang}
              </span>
            </div>
          </motion.div>
        ) : (
          /* Revealed: Daily Relic + Anyang Museum Feature Gallery + Calendar Navigation */
          <motion.div
            key={`artifact-${selectedDate.toISOString().slice(0, 10)}`}
            initial={{ opacity: 0, filter: 'blur(8px)', y: 8 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-x-7 lg:gap-y-5 lg:items-start pb-8"
          >
            {/* Top Controls: Close + Date Nav (Clamped to Local Today) + Calendar Modal Trigger */}
            <div className="pt-2 lg:pt-0 lg:col-span-12 flex items-center justify-between gap-2 text-[11px] text-[#8F8778]">
              <button
                type="button"
                onClick={() => {
                  playChiselTick();
                  setRevealed(false);
                }}
                className="hover:text-[#FFD97D] transition-colors cursor-pointer"
              >
                ← {t.hideToCalendar}
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => shiftDay(-1)}
                  aria-label={extra.prevDay}
                  className="p-1 rounded-full hover:bg-white/5 text-[#C8A25A] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="tracking-wider uppercase text-[#C8A25A] font-medium">
                  {cal.ganZhi} · {cal.monthLabel} {cal.dayNum}
                </span>
                <button
                  type="button"
                  onClick={() => shiftDay(1)}
                  disabled={!canGoNextDay}
                  aria-label={extra.nextDay}
                  title={canGoNextDay ? extra.nextDay : extra.sealedHint}
                  className="p-1 rounded-full hover:bg-white/5 text-[#C8A25A] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  playChiselTick();
                  setCalendarOpen(true);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#C8A25A]/30 px-2.5 py-1 text-[10px] text-[#FFD97D] hover:bg-[#C8A25A]/15 cursor-pointer"
              >
                <CalendarDays className="w-3 h-3" aria-hidden="true" />
                {extra.archiveBtn}
              </button>
            </div>

            {sealedNotice && (
              <div className="lg:col-span-12 rounded-xl border border-[#C8A25A]/35 bg-[#C8A25A]/10 px-3 py-1.5 text-center text-[11px] text-[#FFD97D]">
                {extra.sealedHint}
              </div>
            )}

            {/* Hero Carving Glyph */}
            <div className="pt-1 lg:pt-6 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:rounded-2xl lg:border lg:border-[#C8A25A]/25 lg:bg-[#111013]/85 lg:p-6 flex flex-col items-center text-center">
              <span className="mb-3 rounded-full border border-[#C8A25A]/30 bg-[#C8A25A]/10 px-3 py-0.5 text-[10px] tracking-[0.2em] uppercase text-[#FFD97D]">
                {getCategoryLabel(entry.category, lang)}
              </span>

              <div data-cursor="loupe" className="my-2 relative flex flex-col items-center">
                <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(200,162,90,0.12)_0%,transparent_70%)] pointer-events-none" />
                <OracleGlyphSvg
                  glyph={glyph}
                  fallbackChar={entry.char}
                  showRubbing={showRubbing}
                  animateCarve={true}
                  sizeClass="w-32 h-32 lg:w-40 lg:h-40"
                  corpusMap={corpusMap}
                  lang={lang}
                />
                {glyph?.rubbing && (
                  <button
                    type="button"
                    onClick={() => {
                      playChiselTick();
                      setShowRubbing((v) => !v);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-[#C8A25A] hover:text-[#FFD97D] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {showRubbing ? t.vectorToggle : t.rubbingToggle} · #{glyph.id}
                  </button>
                )}
              </div>

              <h1 className="font-display text-2xl lg:text-3xl text-[#EDE6D6] mt-3">{entry.title[lang]}</h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A25A]/80 mt-1">
                {exhibitLabel(entry.pit, lang)} · {exhibitLabel(entry.era, lang)}
              </p>

              <p className="font-editorial text-base leading-relaxed text-[#D7D0C1] mt-4 px-2 max-w-[360px] lg:max-w-none">
                “{entry.reflection[lang]}”
              </p>

              <p className="text-xs text-[#A89F8D] leading-relaxed mt-4 px-3.5 border-l border-[#C8A25A]/30 text-left">
                {entry.artifactNote[lang]}
              </p>

              {dayJournalCount > 0 && onJumpToJournalDate && (
                <button
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    onJumpToJournalDate(selectedDateKey);
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#FFD97D]/45 bg-[#C8A25A]/15 hover:bg-[#C8A25A]/25 px-3.5 py-1.5 text-[11px] text-[#FFD97D] cursor-pointer transition-colors"
                >
                  <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                  {lang === 'zh'
                    ? `当日已刻录 ${dayJournalCount} 篇《殷契画卷日记》 · 回看动图`
                    : lang === 'ja'
                      ? `この日の日記絵巻 ${dayJournalCount}件 · 振り返る`
                      : lang === 'fr' ? `Revoir les rouleaux enregistrés (${dayJournalCount})`
                      : lang === 'de' ? `Gespeicherte Bildrollen ansehen (${dayJournalCount})`
                      : lang === 'es' ? `Ver los rollos guardados (${dayJournalCount})`
                      : lang === 'ru' ? `Пересмотреть свитки дня (${dayJournalCount})`
                      : `${dayJournalCount} Journal ${dayJournalCount === 1 ? 'Scroll' : 'Scrolls'} saved · Revisit`}
                </button>
              )}
            </div>

            {/* 《每日故宫》灵感：当日深度安阳博物馆图志长卡 */}
            {entry.featureImage && entry.featureTitle && entry.featureStory && (
              <article data-cursor="loupe" className="lg:col-span-7 lg:col-start-6 lg:row-start-2 rounded-2xl overflow-hidden border border-[#C8A25A]/30 bg-[#121114]/90 shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
                <div className="px-4 py-2.5 border-b border-[#C8A25A]/20 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#C8A25A]">
                  <span>{extra.storyLabel}</span>
                  {!isToday && (
                    <button
                      type="button"
                      onClick={() => {
                        playChiselTick();
                        setSelectedDate(localToday);
                      }}
                      className="text-[#FFD97D] underline cursor-pointer"
                    >
                      {extra.backToToday}
                    </button>
                  )}
                </div>

                <div className="relative h-56 sm:h-64 lg:h-72 bg-black overflow-hidden">
                  <img
                    src={entry.featureImage}
                    alt={entry.featureTitle[lang]}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121114] via-transparent to-transparent" />
                  {entry.featureCredit && (
                    <span className="absolute bottom-2 right-3 rounded bg-black/65 px-2 py-0.5 text-[9px] text-[#C7BFAE] backdrop-blur-sm">
                      {entry.featureCredit}
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-2.5">
                  <h2 className="font-display text-lg text-[#FFD97D]">{entry.featureTitle[lang]}</h2>
                  {entry.inscriptionQuote && (
                    <p lang="zh-Hant" className="font-serif-cn text-xs text-[#E5C986] bg-black/40 border-l-2 border-[#C8A25A]/50 px-3 py-1.5 rounded-r">
                      {entry.inscriptionQuote}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-[#D7D0C1]">{entry.featureStory[lang]}</p>
                </div>
              </article>
            )}

            {/* Quick Strip: Unlocked History + Sealed Next Tomorrow Cards (Strictly hides > today) */}
            <div className="space-y-2 lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:rounded-2xl lg:border lg:border-[#C8A25A]/20 lg:bg-[#111013]/75 lg:p-4">
              <div className="flex items-center justify-between text-[11px] text-[#C8A25A]">
                <span>{extra.otherDaysLabel}</span>
                <button
                  type="button"
                  onClick={() => setCalendarOpen(true)}
                  className="underline text-[#FFD97D] cursor-pointer"
                >
                  {extra.archiveBtn} →
                </button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {daysInViewMonth.map((item) => {
                  if (item.isFuture && item.day > localToday.getDate() + 2) return null;
                  if (item.isFuture) {
                    return (
                      <div
                        key={item.day}
                        title={extra.sealedHint}
                        className="shrink-0 w-16 rounded-xl border border-dashed border-[#C8A25A]/20 bg-black/45 p-2 text-center text-[#6E6659]"
                      >
                        <div className="text-[10px] font-mono">{String(item.day).padStart(2, '0')}</div>
                        <Lock className="w-4 h-4 mx-auto my-1.5 text-[#8A754E]" aria-hidden="true" />
                        <div className="text-[9px] truncate">{extra.sealedLabel}</div>
                      </div>
                    );
                  }
                  const active =
                    item.day === selectedDate.getDate() &&
                    viewMonth.month === selectedDate.getMonth() &&
                    viewMonth.year === selectedDate.getFullYear();
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => {
                        playChiselTick();
                        setShowRubbing(false);
                        setSelectedDate(item.date);
                      }}
                      className={`shrink-0 w-16 rounded-xl border p-2 text-center transition cursor-pointer ${
                        active
                          ? 'border-[#FFD97D] bg-[#C8A25A]/20 text-[#FFD97D]'
                          : 'border-[#C8A25A]/20 bg-white/[0.02] text-[#BAAD99] hover:border-[#C8A25A]/50'
                      }`}
                    >
                      <div className="text-[10px] font-mono opacity-80">{String(item.day).padStart(2, '0')}</div>
                      <div className="font-serif-cn text-lg leading-tight my-0.5 text-[#EDE6D6]">
                        {item.artifact?.char}
                      </div>
                      <div className="text-[9px] truncate">
                        {item.artifact?.title[lang].split('·').pop()?.trim()}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-[#8F8778] flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#C8A25A]" aria-hidden="true" />
                <span>
                  {locTime.timezoneLabel} · {extra.unlockCountdown(countdownHours, countdownMins)}
                </span>
              </p>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:col-start-1 lg:row-start-4">
              <button
                type="button"
                onClick={() => {
                  playChiselTick();
                  onJumpToPyromancy();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8A25A]/15 hover:bg-[#C8A25A]/25 border border-[#C8A25A]/45 text-xs tracking-wider text-[#FFD97D] cursor-pointer transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {t.navDivination} →
              </button>
            </div>

            {/* Anyang Yinxu Parallax Corridor Card */}
            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-3 lg:row-span-2 lg:space-y-3 space-y-6">
              <div className="flex flex-col items-center lg:flex-row lg:justify-center text-[#756E61] text-[10px] tracking-[0.25em] uppercase gap-1.5">
                <span>{COMMON_COPY[lang].heritage}</span>
                <ArrowDown className="w-3 h-3 animate-bounce lg:hidden" />
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-[#C8A25A]/25 bg-black">
              <div className="relative h-60 sm:h-68">
                <AmbientVideoLayer
                  src="./videos/anyang-hero.mp4"
                  distantPreview
                  fallbackImage="./assets/anyang-yinxu-map.jpg"
                  opacityClass="opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[10px] tracking-widest uppercase text-[#C8A25A]">
                      <Landmark className="w-3 h-3" />
                      36.12°N, 114.31°E
                    </div>
                    <div className="font-display text-lg text-[#EDE6D6]">
                      {COMMON_COPY[lang].museumName}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-[#8F8778] flex items-center justify-end gap-1">
                      <MapPin className="w-3 h-3 text-[#C8A25A]" />
                      {city.name.split(',')[0]}
                    </div>
                    <div className="font-display text-sm text-[#FFD97D]">
                      {distKm.toLocaleString(lang)} km
                    </div>
                  </div>
                </div>
              </div>

                <div className="p-4 text-xs text-[#A89F8D] leading-relaxed flex items-start gap-2.5">
                  <Compass className="w-4 h-4 text-[#C8A25A] shrink-0 mt-0.5" />
                  <span>{COMMON_COPY[lang].heritageNote}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 《每日故宫》风格月历回看弹窗（严格屏蔽今日之后的内容） */}
      <AnimatePresence>
        {calendarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <div className="w-full max-w-[390px] lg:max-w-[540px] max-h-[82dvh] flex flex-col rounded-2xl border border-[#C8A25A]/40 bg-[#111013] p-4 lg:p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C8A25A]/20 pb-3">
                <div>
                  <h2 className="font-display text-sm tracking-wider text-[#FFD97D]">
                    {extra.calendarTitle}
                  </h2>
                  <p className="text-[10px] text-[#9E9382]">
                    {city.name.split(',')[0]} · {locTime.timeStr} ({locTime.timezoneLabel})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCalendarOpen(false)}
                  aria-label={COMMON_COPY[lang].close}
                  className="rounded-full bg-white/5 p-1.5 text-[#A89F8D] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between py-3 text-xs text-[#EDE6D6]">
                <button
                  type="button"
                  onClick={() => shiftMonth(-1)}
                  className="rounded-full border border-[#C8A25A]/25 p-1.5 hover:bg-[#C8A25A]/15 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-[#C8A25A]" />
                </button>
                <span className="font-display tracking-widest uppercase text-[#FFD97D]">
                  {viewMonth.year} · {viewCalHeader.monthLabel}
                </span>
                <button
                  type="button"
                  onClick={() => shiftMonth(1)}
                  disabled={!canGoNextMonth}
                  className="rounded-full border border-[#C8A25A]/25 p-1.5 hover:bg-[#C8A25A]/15 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4 text-[#C8A25A]" />
                </button>
              </div>

              <div className="grid grid-cols-5 gap-1.5 overflow-y-auto pr-0.5 py-1">
                {daysInViewMonth.map((item) => {
                  if (item.isFuture) {
                    return (
                      <button
                        key={item.day}
                        type="button"
                        onClick={() => {
                          setSealedNotice(true);
                          window.setTimeout(() => setSealedNotice(false), 2000);
                        }}
                        title={extra.sealedHint}
                        className="flex flex-col items-center justify-between rounded-xl border border-dashed border-[#C8A25A]/15 bg-black/50 p-2 text-center text-[#655E52] cursor-not-allowed"
                      >
                        <span className="text-[10px] font-mono">{String(item.day).padStart(2, '0')}</span>
                        <Lock className="w-4 h-4 my-1 text-[#7D6A46]" aria-hidden="true" />
                        <span className="w-full truncate text-[8px]">{extra.sealedLabel}</span>
                      </button>
                    );
                  }

                  const selected =
                    item.day === selectedDate.getDate() &&
                    viewMonth.month === selectedDate.getMonth() &&
                    viewMonth.year === selectedDate.getFullYear();
                  const isRealToday = compareYMD(item.date, localToday) === 0;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => {
                        playPageDissolve();
                        setShowRubbing(false);
                        setSelectedDate(item.date);
                        setCalendarOpen(false);
                        setRevealed(true);
                      }}
                      className={`flex flex-col items-center justify-between rounded-xl border p-2 text-center transition cursor-pointer ${
                        selected
                          ? 'border-[#FFD97D] bg-[#C8A25A]/25 text-[#FFD97D]'
                          : isRealToday
                            ? 'border-[#C8A25A]/60 bg-[#C8A25A]/10 text-[#EDE6D6]'
                            : 'border-[#C8A25A]/15 bg-white/[0.02] text-[#BAAD99] hover:border-[#C8A25A]/45'
                      }`}
                    >
                      <span className="text-[10px] font-mono">{String(item.day).padStart(2, '0')}</span>
                      <span className="font-serif-cn text-lg leading-tight text-[#FFD97D]">
                        {item.artifact?.char}
                      </span>
                      <span className="w-full truncate text-[8px] opacity-85">
                        {item.artifact?.title[lang].split('·').pop()?.trim()}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 mt-2 border-t border-[#C8A25A]/20 flex items-center justify-between gap-2">
                <span className="text-[10px] text-[#8F8778]">
                  {extra.unlockCountdown(countdownHours, countdownMins)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    setSelectedDate(localToday);
                    setViewMonth({ year: localToday.getFullYear(), month: localToday.getMonth() });
                    setCalendarOpen(false);
                    setRevealed(true);
                  }}
                  className="shrink-0 rounded-full border border-[#C8A25A]/45 px-3.5 py-1.5 text-xs text-[#FFD97D] hover:bg-[#C8A25A]/15 cursor-pointer"
                >
                  {extra.backToToday}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
