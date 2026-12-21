import { exhibitLabel } from '../data/exhibitLabels';
import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowDown,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Landmark,
  Lock,
  MapPin,
  Pickaxe,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getCategoryLabel,
  getGanZhiDate,
  getTodaysArtifact,
  isDateBeforeEpoch,
} from '../data/dailyCurated';
import { EXHIBITION_EPOCH, getMonthlyTheme } from '../data/monthlyThemes';
import { UI_TEXT } from '../data/i18n';
import { COMMON_COPY } from '../data/commonCopy';
import { getDistanceToAnyangKm } from '../data/semanticHub';
import { CityLocation, LangCode, OracleGlyph, WeatherSnapshot } from '../types/oracle';
import { playChiselTick, playPageDissolve, playRitualClimax } from '../utils/audioAndExport';
import {
  excavatePastDate,
  getCalendarWallet,
  markTodayDiscovered,
  subscribeCalendarWallet,
} from '../utils/calendarArchive';
import { formatDateKey, listDiaryEntriesByDate, listMonthEntryCounts } from '../utils/diaryArchive';
import { getLocationTime } from '../utils/geoAndIntent';
import { findGlyphByChar } from '../utils/oracleEngine';
import { AmbientVideoLayer } from './AmbientVideoLayer';
import { ExcavationConfirmModal } from './ExcavationConfirmModal';
import { OracleGlyphSvg } from './OracleGlyphSvg';

interface DailyOracleStageProps {
  lang: LangCode;
  corpusMap: Map<string, OracleGlyph>;
  city: CityLocation;
  weather: WeatherSnapshot | null;
  onJumpToPyromancy: () => void;
  onJumpToScroll?: () => void;
  onJumpToJournalDate?: (dateKey: string) => void;
}

const DAILY_EXTRA_COPY: Record<
  LangCode,
  {
    archiveBtn: string;
    calendarTitle: string;
    backToToday: string;
    storyLabel: string;
    specimenLabel: string;
    otherDaysLabel: string;
    prevDay: string;
    nextDay: string;
    sealedLabel: string;
    buriedLabel: string;
    freeTodayLabel: string;
    sealedHint: string;
    epochHint: string;
    passBadge: (n: number) => string;
    walletBanner: (total: number, daily: number, bonus: number) => string;
    walletRule: string;
    monthProgress: (unlocked: number, totalOpenable: number) => string;
    weekdays: string[];
    unlockCountdown: (h: number, m: number) => string;
    corpusBadge: (id: number, unicode: string, variants: number) => string;
    originalRubbingCaption: string;
  }
> = {
  zh: {
    archiveBtn: '秘境日历',
    calendarTitle: '每日殷契 · 秘境日历',
    backToToday: '回到今日',
    storyLabel: '今日安阳 · 重器与故事精讲',
    specimenLabel: '殷墟真迹 · 原拓与字源档案',
    otherDaysLabel: '当月日签（往期封土盲盒 · 点击补拓）',
    prevDay: '前一日',
    nextDay: '后一日',
    sealedLabel: '未启',
    buriedLabel: '封土',
    freeTodayLabel: '今日启封',
    sealedHint: '此时辰未至，当地零点后开启新篇章',
    epochHint: '馆藏日历自 2026 年 1 月开馆纪元起每日递出，绝无重合',
    passBadge: (n) => `补拓签 ${n}`,
    walletBanner: (t, d, b) => `补拓签：${t} 枚（今日补给 ${d} · 互动奖励 ${b}）`,
    walletRule: '今日免费启封；往期封土盲盒每次拂尘消耗 1 枚（每日 00:00 补发 2 枚，问卜成卦或日记存档各再奖 +1 枚）。',
    monthProgress: (u, o) => `本月已出土 ${u}/${o}`,
    weekdays: ['日', '一', '二', '三', '四', '五', '六'],
    unlockCountdown: (h, m) => `距当地明晨 00:00 下一章启封还剩 ${h} 小时 ${m} 分`,
    corpusBadge: (id, uni, v) => `JGW-1203 #${id} · U+${uni} · ${v} 枚拓本参校`,
    originalRubbingCaption: '安阳甲骨原拓影像（高对比显影）',
  },
  en: {
    archiveBtn: 'Calendar',
    calendarTitle: 'Daily Archive · Yinxu Calendar',
    backToToday: 'Today',
    storyLabel: 'Featured Anyang Relic & Story',
    specimenLabel: 'Attested Specimen · Original Rubbing & Origin',
    otherDaysLabel: 'This Month (Past dates stay buried until excavated)',
    prevDay: 'Prev Day',
    nextDay: 'Next Day',
    sealedLabel: 'Sealed',
    buriedLabel: 'Buried',
    freeTodayLabel: 'Open Free',
    sealedHint: 'Future chapter — unlocks at local midnight',
    epochHint: 'Exhibition timeline opens Jan 2026 with zero duplicate glyphs across years',
    passBadge: (n) => `${n} Passes`,
    walletBanner: (t, d, b) => `Excavation Passes: ${t} (${d} daily · ${b} bonus)`,
    walletRule: 'Today opens free. Past buried days spend 1 pass (2 refill daily at midnight; +1 each for completing Divination or saving a Journal).',
    monthProgress: (u, o) => `Excavated ${u}/${o}`,
    weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    unlockCountdown: (h, m) => `Next chapter unlocks at local midnight in ${h}h ${m}m`,
    corpusBadge: (id, uni, v) => `JGW-1203 #${id} · U+${uni} · ${v} variant${v > 1 ? 's' : ''}`,
    originalRubbingCaption: 'Original Anyang Ink Rubbing Specimen',
  },
  fr: {
    archiveBtn: 'Calendrier',
    calendarTitle: 'Archives · Calendrier de Yinxu',
    backToToday: 'Aujourd’hui',
    storyLabel: 'Trésor & Récit d’Anyang du Jour',
    specimenLabel: 'Spécimen Authentifié · Estampage & Origine',
    otherDaysLabel: 'Ce mois-ci (Jours passés enfouis jusqu’à fouille)',
    prevDay: 'Préc.',
    nextDay: 'Suiv.',
    sealedLabel: 'Scellé',
    buriedLabel: 'Enfoui',
    freeTodayLabel: 'Libre',
    sealedHint: 'Chapitre futur — débloqué à minuit locale',
    epochHint: 'L’archive débute en janvier 2026 sans aucun doublon sur plusieurs années',
    passBadge: (n) => `${n} Jetons`,
    walletBanner: (t, d, b) => `Jetons de fouille : ${t} (${d} du jour · ${b} bonus)`,
    walletRule: 'Aujourd’hui est gratuit. Exhumer un jour passé coûte 1 jeton (2 rechargés à minuit ; +1 par divination ou journal).',
    monthProgress: (u, o) => `Exhumés ${u}/${o}`,
    weekdays: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
    unlockCountdown: (h, m) => `Prochain chapitre à minuit locale dans ${h}h ${m}m`,
    corpusBadge: (id, uni, v) => `JGW-1203 #${id} · U+${uni} · ${v} variante${v > 1 ? 's' : ''}`,
    originalRubbingCaption: 'Estampage original d’Anyang',
  },
  de: {
    archiveBtn: 'Kalender',
    calendarTitle: 'Tagesarchiv · Yinxu-Kalender',
    backToToday: 'Heute',
    storyLabel: 'Schatz & Geschichte aus Anyang',
    specimenLabel: 'Belegtes Zeichen · Originalabreibung & Herkunft',
    otherDaysLabel: 'Dieser Monat (Vergangenheit bis zur Grabung verborgen)',
    prevDay: 'Vorheriger',
    nextDay: 'Nächster',
    sealedLabel: 'Versiegelt',
    buriedLabel: 'Verborgen',
    freeTodayLabel: 'Frei',
    sealedHint: 'Zukünftiges Kapitel — öffnet um Mitternacht',
    epochHint: 'Das Ausstellungsarchiv startet im Januar 2026 völlig überschneidungsfrei',
    passBadge: (n) => `${n} Marken`,
    walletBanner: (t, d, b) => `Grabungsmarken: ${t} (${d} täglich · ${b} Bonus)`,
    walletRule: 'Heute öffnet kostenlos. Frühere verborgene Tage kosten 1 Marke (2 täglich um Mitternacht; +1 je Orakel oder Tagebuch).',
    monthProgress: (u, o) => `Freigelegt ${u}/${o}`,
    weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    unlockCountdown: (h, m) => `Nächstes Kapitel um Mitternacht in ${h} Std. ${m} Min.`,
    corpusBadge: (id, uni, v) => `JGW-1203 #${id} · U+${uni} · ${v} Variante${v > 1 ? 'n' : ''}`,
    originalRubbingCaption: 'Originaler Knochenabdruck aus Anyang',
  },
  es: {
    archiveBtn: 'Calendario',
    calendarTitle: 'Archivo · Calendario de Yinxu',
    backToToday: 'Hoy',
    storyLabel: 'Reliquia y Relato de Anyang',
    specimenLabel: 'Espécimen Autenticado · Calco Original y Origen',
    otherDaysLabel: 'Este mes (Días pasados ocultos hasta excavar)',
    prevDay: 'Anterior',
    nextDay: 'Siguiente',
    sealedLabel: 'Sellado',
    buriedLabel: 'Oculto',
    freeTodayLabel: 'Gratis',
    sealedHint: 'Capítulo futuro — se abre a medianoche local',
    epochHint: 'El calendario comienza en enero de 2026 sin glifos repetidos entre meses',
    passBadge: (n) => `${n} Pases`,
    walletBanner: (t, d, b) => `Pases de excavación: ${t} (${d} diarios · ${b} extra)`,
    walletRule: 'Hoy abre gratis. Desenterrar un día pasado usa 1 pase (2 cada medianoche; +1 por cada adivinación o diario).',
    monthProgress: (u, o) => `Excavados ${u}/${o}`,
    weekdays: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'],
    unlockCountdown: (h, m) => `Próximo capítulo a medianoche local en ${h}h ${m}m`,
    corpusBadge: (id, uni, v) => `JGW-1203 #${id} · U+${uni} · ${v} variante${v > 1 ? 's' : ''}`,
    originalRubbingCaption: 'Calco original en tinta de Anyang',
  },
  ja: {
    archiveBtn: '秘境暦',
    calendarTitle: '毎日殷契 · 秘境カレンダー',
    backToToday: '今日に戻る',
    storyLabel: '本日の安陽・国宝と歴史物語',
    specimenLabel: '殷墟真跡・原拓と造字アーカイブ',
    otherDaysLabel: '今月の暦（過去日は発掘するまで秘密）',
    prevDay: '前日',
    nextDay: '翌日',
    sealedLabel: '封印',
    buriedLabel: '封土',
    freeTodayLabel: '本日開封',
    sealedHint: '現地時間0時に新しい章が開きます',
    epochHint: '2026年1月の開館紀元より、毎月重複のない甲骨文字を展示しています',
    passBadge: (n) => `発掘札 ${n}`,
    walletBanner: (t, d, b) => `発掘札：${t} 枚（本日分 ${d}・特典 ${b}）`,
    walletRule: '当日は無料開封。過去の封土ボックスは1回1枚消費（毎日0時に2枚補充・占いや日記保存で各+1枚）。',
    monthProgress: (u, o) => `今月の発掘 ${u}/${o}`,
    weekdays: ['日', '月', '火', '水', '木', '金', '土'],
    unlockCountdown: (h, m) => `現地時間0時の次章開封まであと ${h}時間${m}分`,
    corpusBadge: (id, uni, v) => `JGW-1203 #${id} · U+${uni} · ${v} 種の拓本対照`,
    originalRubbingCaption: '安陽甲骨・原拓標本',
  },
  ru: {
    archiveBtn: 'Календарь',
    calendarTitle: 'Ежедневный Иньци · Календарь тайн',
    backToToday: 'Сегодня',
    storyLabel: 'Артефакт и история дня из Аньяна',
    specimenLabel: 'Подлинный знак · Эстампаж и происхождение',
    otherDaysLabel: 'Текущий месяц (прошлые дни скрыты до раскопок)',
    prevDay: 'Назад',
    nextDay: 'Вперёд',
    sealedLabel: 'Скрыто',
    buriedLabel: 'Под землёй',
    freeTodayLabel: 'Открыть',
    sealedHint: 'Будущая глава откроется в местную полночь',
    epochHint: 'Архив открыт с января 2026 года без единого повтора знаков между месяцами',
    passBadge: (n) => `Жетоны: ${n}`,
    walletBanner: (t, d, b) => `Жетоны раскопок: ${t} (дневных ${d} · бонус ${b})`,
    walletRule: 'Сегодняшний день открывается бесплатно. Прошлый день стоит 1 жетон (2 в полночь; +1 за гадание или дневник).',
    monthProgress: (u, o) => `Открыто ${u}/${o}`,
    weekdays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    unlockCountdown: (h, m) => `Новая глава откроется в полночь через ${h} ч ${m} мин`,
    corpusBadge: (id, uni, v) => `JGW-1203 #${id} · U+${uni} · вариантов: ${v}`,
    originalRubbingCaption: 'Подлинный эстампаж из Аньяна',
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
  onJumpToScroll,
  onJumpToJournalDate,
}) => {
  const t = UI_TEXT[lang];
  const extra = DAILY_EXTRA_COPY[lang];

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
  const todayKey = formatDateKey(locTime.year, locTime.month - 1, locTime.day);

  const [walletTick, setWalletTick] = useState(0);
  useEffect(() => subscribeCalendarWallet(() => setWalletTick((v) => v + 1)), []);
  const wallet = useMemo(() => getCalendarWallet(todayKey), [todayKey, walletTick]);

  const [selectedDate, setSelectedDate] = useState<Date>(localToday);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>({
    year: locTime.year,
    month: locTime.month - 1,
  });
  const [revealed, setRevealed] = useState(false);
  const [showRubbing, setShowRubbing] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [noticeBanner, setNoticeBanner] = useState<string | null>(null);
  const [dayJournalCount, setDayJournalCount] = useState(0);
  const [monthJournalCounts, setMonthJournalCounts] = useState<Record<string, number>>({});
  const [pendingExcavateDate, setPendingExcavateDate] = useState<Date | null>(null);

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

  useEffect(() => {
    let cancelled = false;
    listMonthEntryCounts(viewMonth.year, viewMonth.month).then((counts) => {
      if (!cancelled) setMonthJournalCounts(counts);
    });
    return () => {
      cancelled = true;
    };
  }, [viewMonth.year, viewMonth.month, calendarOpen, revealed]);

  useEffect(() => {
    setSelectedDate((prev) => (compareYMD(prev, localToday) > 0 ? localToday : prev));
    setViewMonth((prev) => {
      const ymPrev = prev.year * 12 + prev.month;
      const ymToday = localToday.getFullYear() * 12 + localToday.getMonth();
      return ymPrev > ymToday ? { year: localToday.getFullYear(), month: localToday.getMonth() } : prev;
    });
  }, [localToday]);

  useEffect(() => {
    setSelectedDate(localToday);
    setViewMonth({ year: localToday.getFullYear(), month: localToday.getMonth() });
    setShowRubbing(false);
  }, [city.lat, city.lng]); // eslint-disable-line react-hooks/exhaustive-deps

  const showTransientNotice = (msg: string) => {
    setNoticeBanner(msg);
    window.setTimeout(() => setNoticeBanner((cur) => (cur === msg ? null : cur)), 2400);
  };

  const cal = getGanZhiDate(selectedDate, lang);
  const entry = getTodaysArtifact(selectedDate);
  const glyph = findGlyphByChar(corpusMap, entry.char);
  const distKm = getDistanceToAnyangKm(city.lat, city.lng);
  const currentMonthTheme = getMonthlyTheme(selectedDate.getMonth() + 1);
  const viewMonthTheme = getMonthlyTheme(viewMonth.month + 1);

  const isToday = compareYMD(selectedDate, localToday) === 0;
  const canGoNextDay = compareYMD(selectedDate, localToday) < 0;
  const epochYM = EXHIBITION_EPOCH.year * 12 + EXHIBITION_EPOCH.month0;
  const viewYM = viewMonth.year * 12 + viewMonth.month;
  const todayYM = localToday.getFullYear() * 12 + localToday.getMonth();
  const canGoPrevMonth = viewYM > epochYM;
  const canGoNextMonth = viewYM < todayYM;

  const countdownHours = Math.floor(locTime.msUntilMidnight / 3600000);
  const countdownMins = Math.floor((locTime.msUntilMidnight % 3600000) / 60000);

  const firstWeekday = new Date(viewMonth.year, viewMonth.month, 1).getDay();
  const daysInViewMonth = useMemo(() => {
    const count = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
    return Array.from({ length: count }, (_, idx) => {
      const d = new Date(viewMonth.year, viewMonth.month, idx + 1);
      const dKey = formatDateKey(viewMonth.year, viewMonth.month, idx + 1);
      const cmp = compareYMD(d, localToday);
      const isFuture = cmp > 0;
      const isRealToday = cmp === 0;
      const isDiscovered = wallet.discoveredDates.has(dKey);
      const ganZhi = getGanZhiDate(d, lang).ganZhi;
      // Never compute or attach artifact data onto buried past cells in the state model
      const canShowArtifact = isRealToday ? isDiscovered : !isFuture && isDiscovered;
      return {
        day: idx + 1,
        date: d,
        dateKey: dKey,
        isFuture,
        isRealToday,
        isDiscovered,
        ganZhi,
        artifact: canShowArtifact ? getTodaysArtifact(d) : null,
      };
    });
  }, [viewMonth.year, viewMonth.month, localToday, wallet.discoveredDates, lang]);

  const monthStats = useMemo(() => {
    const openable = daysInViewMonth.filter((item) => !item.isFuture).length;
    const unlocked = daysInViewMonth.filter((item) => !item.isFuture && item.isDiscovered).length;
    return { unlocked, openable };
  }, [daysInViewMonth]);

  const openTodayReveal = () => {
    playPageDissolve();
    playRitualClimax();
    if (isToday) {
      markTodayDiscovered(todayKey);
    }
    setRevealed(true);
  };

  const handleSelectCalendarDay = (item: (typeof daysInViewMonth)[number]) => {
    if (item.isFuture) {
      showTransientNotice(extra.sealedHint);
      return;
    }
    if (item.isRealToday) {
      playPageDissolve();
      markTodayDiscovered(todayKey);
      setShowRubbing(false);
      setSelectedDate(item.date);
      setCalendarOpen(false);
      setRevealed(true);
      return;
    }
    if (item.isDiscovered) {
      playPageDissolve();
      setShowRubbing(false);
      setSelectedDate(item.date);
      setCalendarOpen(false);
      setRevealed(true);
      return;
    }
    // Buried past day -> open Scheme B Excavation Confirmation (never silently bypass or drain pass)
    playChiselTick();
    setPendingExcavateDate(item.date);
  };

  const shiftDay = (delta: number) => {
    const candidate = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate() + delta
    );
    if (isDateBeforeEpoch(candidate)) {
      showTransientNotice(extra.epochHint);
      return;
    }
    const cmp = compareYMD(candidate, localToday);
    if (cmp > 0) {
      showTransientNotice(extra.sealedHint);
      return;
    }
    const candKey = formatDateKey(candidate.getFullYear(), candidate.getMonth(), candidate.getDate());
    if (cmp < 0 && !wallet.discoveredDates.has(candKey)) {
      playChiselTick();
      setPendingExcavateDate(candidate);
      return;
    }
    if (cmp === 0) {
      markTodayDiscovered(todayKey);
    }
    playChiselTick();
    setShowRubbing(false);
    setSelectedDate(candidate);
    setViewMonth({ year: candidate.getFullYear(), month: candidate.getMonth() });
  };

  const shiftMonth = (delta: number) => {
    const nextDate = new Date(viewMonth.year, viewMonth.month + delta, 1);
    const ymNext = nextDate.getFullYear() * 12 + nextDate.getMonth();
    if (ymNext < epochYM) {
      showTransientNotice(extra.epochHint);
      return;
    }
    if (ymNext > todayYM) return;
    playChiselTick();
    setViewMonth({ year: nextDate.getFullYear(), month: nextDate.getMonth() });
  };

  const confirmExcavatePending = () => {
    if (!pendingExcavateDate) return;
    const pKey = formatDateKey(
      pendingExcavateDate.getFullYear(),
      pendingExcavateDate.getMonth(),
      pendingExcavateDate.getDate()
    );
    const res = excavatePastDate(pKey, todayKey);
    if (res.ok) {
      playPageDissolve();
      playRitualClimax();
      setShowRubbing(false);
      setSelectedDate(pendingExcavateDate);
      setViewMonth({
        year: pendingExcavateDate.getFullYear(),
        month: pendingExcavateDate.getMonth(),
      });
      setPendingExcavateDate(null);
      setCalendarOpen(false);
      setRevealed(true);
    }
  };

  const viewMonthHeaderLabel = new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'long',
  }).format(new Date(viewMonth.year, viewMonth.month, 1));

  const pendingKey = pendingExcavateDate
    ? formatDateKey(
        pendingExcavateDate.getFullYear(),
        pendingExcavateDate.getMonth(),
        pendingExcavateDate.getDate()
      )
    : '';
  const pendingGanZhi = pendingExcavateDate ? getGanZhiDate(pendingExcavateDate, lang).ganZhi : '';
  const pendingTheme = pendingExcavateDate
    ? getMonthlyTheme(pendingExcavateDate.getMonth() + 1)
    : viewMonthTheme;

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

            {/* Top Row: Monthly Hall + Local Timezone Clock + Calendar Lookback Trigger */}
            <div className="relative z-10 w-full flex items-start justify-between gap-2">
              <div className="text-left space-y-1">
                <div className="text-[10px] tracking-[0.22em] uppercase text-[#C8A25A]">
                  {t.dailyTag} · {currentMonthTheme.hallCode}
                </div>
                <div className="text-xs font-medium text-[#E5C986]">{currentMonthTheme.title[lang]}</div>
                <div className="text-[11px] text-[#A89F8D]">{cal.solarTerm[lang]}</div>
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
                <span>{extra.archiveBtn}</span>
                <span className="rounded-full bg-[#C8A25A]/25 border border-[#C8A25A]/40 px-1.5 py-0.2 text-[10px] text-[#FFD97D]">
                  {wallet.totalPasses}
                </span>
              </button>
            </div>

            {/* Hollowed-out Gold Outline Numerals */}
            <button
              type="button"
              data-cursor="loupe"
              onClick={openTodayReveal}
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
                onClick={openTodayReveal}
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
          /* Revealed: Daily Relic + Monthly Hall + Anyang Feature + Non-Spoiler Calendar Strip */
          <motion.div
            key={`artifact-${selectedDateKey}`}
            initial={{ opacity: 0, filter: 'blur(8px)', y: 8 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-x-7 lg:gap-y-5 lg:items-start pb-8"
          >
            {/* Top Controls: Close + Date Nav + Calendar Modal Trigger */}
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
                <span>{extra.archiveBtn}</span>
                <span className="text-[#C8A25A]">· {wallet.totalPasses}</span>
              </button>
            </div>

            {noticeBanner && (
              <div className="lg:col-span-12 rounded-xl border border-[#C8A25A]/35 bg-[#C8A25A]/10 px-3 py-1.5 text-center text-[11px] text-[#FFD97D]">
                {noticeBanner}
              </div>
            )}

            {/* Monthly Hall Strip */}
            <div className="lg:col-span-12 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C8A25A]/20 bg-[#121013]/85 px-3.5 py-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded bg-[#C8A25A]/15 border border-[#C8A25A]/35 px-1.5 py-0.5 text-[10px] font-mono text-[#FFD97D]">
                  {currentMonthTheme.hallCode}
                </span>
                <span className="font-medium text-[#EDE6D6]">{currentMonthTheme.title[lang]}</span>
              </div>
              <span className="text-[11px] text-[#A89F8D]">{currentMonthTheme.subtitle[lang]}</span>
            </div>

            {/* Hero Carving Glyph */}
            <div className="pt-1 lg:pt-6 lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:rounded-2xl lg:border lg:border-[#C8A25A]/25 lg:bg-[#111013]/85 lg:p-6 flex flex-col items-center text-center">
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
                      : lang === 'fr'
                        ? `Revoir les rouleaux enregistrés (${dayJournalCount})`
                        : lang === 'de'
                          ? `Gespeicherte Bildrollen ansehen (${dayJournalCount})`
                          : lang === 'es'
                            ? `Ver los rollos guardados (${dayJournalCount})`
                            : lang === 'ru'
                              ? `Пересмотреть свитки дня (${dayJournalCount})`
                              : `${dayJournalCount} Journal ${dayJournalCount === 1 ? 'Scroll' : 'Scrolls'} saved · Revisit`}
                </button>
              )}
            </div>

            {/* Right Feature Card: Flagship Relic Photography OR Honest Attested Rubbing Specimen */}
            {entry.featureImage && entry.featureTitle && entry.featureStory ? (
              <article
                data-cursor="loupe"
                className="lg:col-span-7 lg:col-start-6 lg:row-start-3 rounded-2xl overflow-hidden border border-[#C8A25A]/30 bg-[#121114]/90 shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
              >
                <div className="px-4 py-2.5 border-b border-[#C8A25A]/20 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#C8A25A]">
                  <span>{extra.storyLabel}</span>
                  {!isToday && (
                    <button
                      type="button"
                      onClick={() => {
                        playChiselTick();
                        setSelectedDate(localToday);
                        setViewMonth({ year: localToday.getFullYear(), month: localToday.getMonth() });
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
                    <p
                      lang="zh-Hant"
                      className="font-serif-cn text-xs text-[#E5C986] bg-black/40 border-l-2 border-[#C8A25A]/50 px-3 py-1.5 rounded-r"
                    >
                      {entry.inscriptionQuote}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-[#D7D0C1]">{entry.featureStory[lang]}</p>
                </div>
              </article>
            ) : (
              <article
                data-cursor="loupe"
                className="lg:col-span-7 lg:col-start-6 lg:row-start-3 rounded-2xl overflow-hidden border border-[#C8A25A]/30 bg-[#121114]/90 shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
              >
                <div className="px-4 py-2.5 border-b border-[#C8A25A]/20 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#C8A25A]">
                  <span>{extra.specimenLabel}</span>
                  {!isToday && (
                    <button
                      type="button"
                      onClick={() => {
                        playChiselTick();
                        setSelectedDate(localToday);
                        setViewMonth({ year: localToday.getFullYear(), month: localToday.getMonth() });
                      }}
                      className="text-[#FFD97D] underline cursor-pointer"
                    >
                      {extra.backToToday}
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 bg-black/65 border-b border-[#C8A25A]/15">
                  {glyph?.rubbing && (
                    <div className="flex flex-col items-center justify-center p-5 border-b sm:border-b-0 sm:border-r border-[#C8A25A]/15 bg-[#09080A]">
                      <img
                        src={`./rubbings/${glyph.rubbing}`}
                        alt={`Original rubbing of ${entry.char}`}
                        className="h-36 w-36 object-contain invert sepia contrast-150 brightness-95 rounded-lg border border-[#C8A25A]/25 p-2 bg-black"
                        loading="lazy"
                      />
                      <span className="mt-2 text-[10px] text-[#A89F8D]">{extra.originalRubbingCaption}</span>
                    </div>
                  )}
                  <div className={`relative h-48 sm:h-auto min-h-[190px] overflow-hidden ${glyph?.rubbing ? '' : 'sm:col-span-2'}`}>
                    <img
                      src={currentMonthTheme.heroImage}
                      alt={currentMonthTheme.title[lang]}
                      className="w-full h-full object-cover opacity-75"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121114] via-[#121114]/35 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="inline-block rounded bg-black/65 px-2 py-0.5 text-[9px] font-mono text-[#FFD97D] border border-[#C8A25A]/30">
                        {currentMonthTheme.hallCode}
                      </span>
                      <div className="mt-1 font-display text-sm text-[#EDE6D6]">
                        {currentMonthTheme.title[lang]}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-2.5">
                  {glyph && (
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A25A]/30 bg-black/45 px-2.5 py-0.5 text-[10px] font-mono text-[#E5C986]">
                      {extra.corpusBadge(glyph.id, glyph.unicode, Math.max(1, glyph.variants || 1))}
                    </div>
                  )}
                  <p className="text-xs leading-relaxed text-[#D7D0C1]">
                    {currentMonthTheme.curatorialNote[lang]}
                  </p>
                </div>
              </article>
            )}

            {/* Quick Strip: Unlocked History + Buried Non-Spoiler Blind Boxes + Sealed Future */}
            <div className="space-y-2 lg:col-span-5 lg:col-start-1 lg:row-start-4 lg:rounded-2xl lg:border lg:border-[#C8A25A]/20 lg:bg-[#111013]/75 lg:p-4">
              <div className="flex items-center justify-between text-[11px] text-[#C8A25A]">
                <span>{extra.otherDaysLabel}</span>
                <button
                  type="button"
                  onClick={() => setCalendarOpen(true)}
                  className="underline text-[#FFD97D] cursor-pointer shrink-0 ml-2"
                >
                  {extra.archiveBtn} · {extra.passBadge(wallet.totalPasses)} →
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
                  if (!item.isRealToday && !item.isDiscovered) {
                    // Past Buried Blind-Box: ZERO spoiler of character or title
                    return (
                      <button
                        key={item.day}
                        type="button"
                        onClick={() => handleSelectCalendarDay(item)}
                        className="shrink-0 w-16 rounded-xl border border-dashed border-[#C8A25A]/30 bg-[#141216] hover:border-[#FFD97D]/60 p-2 text-center text-[#9E9382] hover:text-[#FFD97D] transition cursor-pointer"
                      >
                        <div className="text-[10px] font-mono">{String(item.day).padStart(2, '0')}</div>
                        <div className="font-serif-cn text-base leading-tight my-1 text-[#C8A25A]/75">？</div>
                        <div className="text-[9px] truncate">{extra.buriedLabel}</div>
                      </button>
                    );
                  }

                  const active =
                    item.day === selectedDate.getDate() &&
                    viewMonth.month === selectedDate.getMonth() &&
                    viewMonth.year === selectedDate.getFullYear();
                  const hasJournal = (monthJournalCounts[item.dateKey] ?? 0) > 0;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => handleSelectCalendarDay(item)}
                      className={`relative shrink-0 w-16 rounded-xl border p-2 text-center transition cursor-pointer ${
                        active
                          ? 'border-[#FFD97D] bg-[#C8A25A]/20 text-[#FFD97D]'
                          : 'border-[#C8A25A]/25 bg-white/[0.03] text-[#BAAD99] hover:border-[#C8A25A]/55'
                      }`}
                    >
                      {hasJournal && (
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#E04F33]"
                        />
                      )}
                      <div className="text-[10px] font-mono opacity-80">{String(item.day).padStart(2, '0')}</div>
                      <div className="font-serif-cn text-lg leading-tight my-0.5 text-[#EDE6D6]">
                        {item.artifact ? item.artifact.char : '今'}
                      </div>
                      <div className="text-[9px] truncate">
                        {item.artifact
                          ? item.artifact.title[lang].split('·').pop()?.trim()
                          : extra.freeTodayLabel}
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

            <div className="flex justify-center lg:col-span-5 lg:col-start-1 lg:row-start-5">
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
            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-4 lg:row-span-2 lg:space-y-3 space-y-6">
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

      {/* Scheme B Monthly Curated Mystery Calendar Modal (Portal above sticky bar) */}
      {(() => {
        const modalNode = (
          <AnimatePresence>
            {calendarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
                  paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
                }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md px-3 sm:px-4"
              >
                <div className="w-full max-w-[400px] lg:max-w-[580px] max-h-[88dvh] flex flex-col rounded-2xl border border-[#C8A25A]/40 bg-[#111013] p-4 lg:p-6 shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#C8A25A]/20 pb-3 shrink-0">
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

              <div className="flex-1 overflow-y-auto pr-0.5 space-y-3 pt-3">
                {/* Excavation Pass Wallet Banner */}
                <div className="rounded-xl border border-[#C8A25A]/30 bg-[#C8A25A]/[0.07] px-3 py-2 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#FFD97D]">
                    <span className="inline-flex items-center gap-1.5">
                      <Pickaxe className="w-3.5 h-3.5 text-[#C8A25A]" aria-hidden="true" />
                      {extra.walletBanner(
                        wallet.totalPasses,
                        wallet.dailyFreeRemaining,
                        wallet.bonusPasses
                      )}
                    </span>
                    <span className="text-[10px] text-[#E5C986]">
                      {extra.monthProgress(monthStats.unlocked, monthStats.openable)}
                    </span>
                  </div>
                  <p className="text-[10px] leading-relaxed text-[#BAAD99]">{extra.walletRule}</p>
                </div>

                {/* Month Navigation */}
                <div className="flex items-center justify-between text-xs text-[#EDE6D6]">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    disabled={!canGoPrevMonth}
                    title={canGoPrevMonth ? undefined : extra.epochHint}
                    className="rounded-full border border-[#C8A25A]/25 p-1.5 hover:bg-[#C8A25A]/15 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#C8A25A]" />
                  </button>
                  <span className="font-display tracking-widest uppercase text-[#FFD97D]">
                    {viewMonthHeaderLabel}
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

                {/* Monthly Exhibition Hall Banner (distinct per month!) */}
                <div className="flex items-center gap-3 rounded-xl border border-[#C8A25A]/25 bg-black/55 p-2.5">
                  <img
                    src={viewMonthTheme.heroImage}
                    alt={viewMonthTheme.title[lang]}
                    className="h-14 w-16 shrink-0 rounded-lg object-cover border border-[#C8A25A]/25"
                    loading="lazy"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#C8A25A]">
                      <span>{viewMonthTheme.hallCode}</span>
                      <span>·</span>
                      <span className="truncate">{viewMonthTheme.subtitle[lang]}</span>
                    </div>
                    <div className="text-xs font-semibold text-[#FFD97D] truncate">
                      {viewMonthTheme.title[lang]}
                    </div>
                    <p className="text-[10px] leading-snug text-[#A89F8D] line-clamp-2">
                      {viewMonthTheme.curatorialNote[lang]}
                    </p>
                  </div>
                </div>

                {/* 7-column Real Weekday Calendar Grid */}
                <div className="grid grid-cols-7 gap-1 text-center">
                  {extra.weekdays.map((w) => (
                    <div key={w} className="py-1 text-[10px] text-[#8F8778]">
                      {w}
                    </div>
                  ))}
                  {Array.from({ length: firstWeekday }).map((_, i) => (
                    <div key={`blank-${i}`} />
                  ))}
                  {daysInViewMonth.map((item) => {
                    if (item.isFuture) {
                      return (
                        <button
                          key={item.day}
                          type="button"
                          onClick={() => showTransientNotice(extra.sealedHint)}
                          title={extra.sealedHint}
                          className="flex h-14 flex-col items-center justify-between rounded-xl border border-dashed border-[#C8A25A]/15 bg-black/45 p-1.5 text-center text-[#655E52] cursor-not-allowed"
                        >
                          <span className="text-[10px] font-mono">{String(item.day).padStart(2, '0')}</span>
                          <Lock className="w-3.5 h-3.5 text-[#7D6A46]" aria-hidden="true" />
                          <span className="w-full truncate text-[8px]">{extra.sealedLabel}</span>
                        </button>
                      );
                    }

                    if (!item.isRealToday && !item.isDiscovered) {
                      // Buried Past Blind-Box: NO glyph or title revealed!
                      return (
                        <button
                          key={item.day}
                          type="button"
                          onClick={() => handleSelectCalendarDay(item)}
                          className="flex h-14 flex-col items-center justify-between rounded-xl border border-dashed border-[#C8A25A]/30 bg-[#171419] hover:border-[#FFD97D]/70 p-1.5 text-center text-[#A89F8D] hover:text-[#FFD97D] transition cursor-pointer"
                        >
                          <span className="text-[10px] font-mono">{String(item.day).padStart(2, '0')}</span>
                          <span className="font-serif-cn text-sm leading-none text-[#C8A25A]/80">？</span>
                          <span className="w-full truncate text-[8px] text-[#8F8778]">
                            {item.ganZhi.slice(0, 2)}
                          </span>
                        </button>
                      );
                    }

                    const selected =
                      item.day === selectedDate.getDate() &&
                      viewMonth.month === selectedDate.getMonth() &&
                      viewMonth.year === selectedDate.getFullYear();
                    const hasJournal = (monthJournalCounts[item.dateKey] ?? 0) > 0;
                    return (
                      <button
                        key={item.day}
                        type="button"
                        onClick={() => handleSelectCalendarDay(item)}
                        className={`relative flex h-14 flex-col items-center justify-between rounded-xl border p-1.5 text-center transition cursor-pointer ${
                          selected
                            ? 'border-[#FFD97D] bg-[#C8A25A]/25 text-[#FFD97D]'
                            : item.isRealToday
                              ? 'border-[#FFD97D]/60 bg-[#C8A25A]/15 text-[#EDE6D6]'
                              : 'border-[#C8A25A]/25 bg-white/[0.03] text-[#BAAD99] hover:border-[#C8A25A]/55'
                        }`}
                      >
                        {hasJournal && (
                          <span
                            aria-hidden="true"
                            className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#E04F33]"
                          />
                        )}
                        <span className="text-[10px] font-mono">{String(item.day).padStart(2, '0')}</span>
                        <span className="font-serif-cn text-base leading-none text-[#FFD97D]">
                          {item.artifact ? item.artifact.char : '今'}
                        </span>
                        <span className="w-full truncate text-[8px] opacity-85">
                          {item.artifact
                            ? item.artifact.title[lang].split('·').pop()?.trim()
                            : extra.freeTodayLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-3 mt-2 border-t border-[#C8A25A]/20 flex items-center justify-between gap-2 shrink-0">
                <span className="text-[10px] text-[#8F8778]">
                  {extra.unlockCountdown(countdownHours, countdownMins)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playChiselTick();
                    markTodayDiscovered(todayKey);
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
        );
        return typeof document === 'undefined' ? modalNode : createPortal(modalNode, document.body);
      })()}

      {/* Scheme B Buried-Date Excavation Confirmation Modal */}
      <ExcavationConfirmModal
        open={Boolean(pendingExcavateDate)}
        lang={lang}
        dateKey={pendingKey}
        ganZhi={pendingGanZhi}
        theme={pendingTheme}
        wallet={wallet}
        onConfirm={confirmExcavatePending}
        onClose={() => setPendingExcavateDate(null)}
        onGoDivination={() => {
          setCalendarOpen(false);
          onJumpToPyromancy();
        }}
        onGoJournal={
          onJumpToScroll
            ? () => {
                setCalendarOpen(false);
                onJumpToScroll();
              }
            : undefined
        }
      />
    </div>
  );
};
