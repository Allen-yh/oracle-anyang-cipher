import { LangCode } from '../types/oracle';
import { EXHIBITION_EPOCH_KEY } from '../data/monthlyThemes';

export const PASS_REWARD_COPY: Record<
  LangCode,
  {
    awardedDivination: (total: number) => string;
    awardedJournal: (total: number) => string;
  }
> = {
  zh: {
    awardedDivination: (t) => `完成礼占 · 获赠 +1 枚往期日历补拓签（当前可用 ${t} 枚）`,
    awardedJournal: (t) => `日记已入册 · 获赠 +1 枚往期日历补拓签（当前可用 ${t} 枚）`,
  },
  en: {
    awardedDivination: (t) => `Reading complete · +1 Calendar Excavation Pass (${t} total)`,
    awardedJournal: (t) => `Scroll saved · +1 Calendar Excavation Pass (${t} total)`,
  },
  fr: {
    awardedDivination: (t) => `Tirage achevé · +1 jeton de fouille (${t} disponibles)`,
    awardedJournal: (t) => `Journal archivé · +1 jeton de fouille (${t} disponibles)`,
  },
  de: {
    awardedDivination: (t) => `Orakel beendet · +1 Grabungsmarke (${t} gesamt)`,
    awardedJournal: (t) => `Tagebuch gespeichert · +1 Grabungsmarke (${t} gesamt)`,
  },
  es: {
    awardedDivination: (t) => `Consulta completada · +1 pase de excavación (${t} en total)`,
    awardedJournal: (t) => `Diario guardado · +1 pase de excavación (${t} en total)`,
  },
  ja: {
    awardedDivination: (t) => `占卜完了・過去日カレンダー発掘札 +1 枚獲得（計 ${t} 枚）`,
    awardedJournal: (t) => `日記保存完了・過去日カレンダー発掘札 +1 枚獲得（計 ${t} 枚）`,
  },
  ru: {
    awardedDivination: (t) => `Гадание завершено · +1 жетон раскопок (всего: ${t})`,
    awardedJournal: (t) => `Запись сохранена · +1 жетон раскопок (всего: ${t})`,
  },
};

export const DAILY_FREE_EXCAVATION_PASSES = 2;
export const MAX_DAILY_EARN_PER_SOURCE = 2;
export const MAX_BONUS_PASSES = 12;
export const CALENDAR_WALLET_EVENT = 'oracle-calendar-wallet-changed';

const STORAGE_KEY = 'oracle_calendar_archive_v1';

export type RewardSource = 'divination' | 'journal';

interface StoredCalendarArchive {
  discoveredDates: string[];
  dailyFreeDate: string;
  dailyFreeRemaining: number;
  bonusPasses: number;
  grantedDailyDates: string[];
  earnCountsByDate: Record<string, { divination: number; journal: number }>;
}

export interface CalendarWalletSnapshot {
  todayKey: string;
  dailyFreeRemaining: number;
  bonusPasses: number;
  totalPasses: number;
  discoveredDates: Set<string>;
  earnedToday: { divination: number; journal: number };
}

let memoryStore: StoredCalendarArchive | null = null;

function createEmptyState(): StoredCalendarArchive {
  return {
    discoveredDates: [],
    dailyFreeDate: '',
    dailyFreeRemaining: 0,
    bonusPasses: 0,
    grantedDailyDates: [],
    earnCountsByDate: {},
  };
}

function readRawState(): StoredCalendarArchive {
  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredCalendarArchive>;
        return {
          discoveredDates: Array.isArray(parsed.discoveredDates) ? parsed.discoveredDates : [],
          dailyFreeDate: typeof parsed.dailyFreeDate === 'string' ? parsed.dailyFreeDate : '',
          dailyFreeRemaining:
            typeof parsed.dailyFreeRemaining === 'number' ? Math.max(0, parsed.dailyFreeRemaining) : 0,
          bonusPasses: typeof parsed.bonusPasses === 'number' ? Math.max(0, parsed.bonusPasses) : 0,
          grantedDailyDates: Array.isArray(parsed.grantedDailyDates) ? parsed.grantedDailyDates : [],
          earnCountsByDate:
            parsed.earnCountsByDate && typeof parsed.earnCountsByDate === 'object'
              ? parsed.earnCountsByDate
              : {},
        };
      }
    } catch {
      // fall through to memoryStore
    }
  }
  return memoryStore ? { ...memoryStore } : createEmptyState();
}

function writeRawState(state: StoredCalendarArchive): void {
  memoryStore = state;
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota / restricted WebView errors
    }
  }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    try {
      window.dispatchEvent(new CustomEvent(CALENDAR_WALLET_EVENT));
    } catch {
      // ignore event dispatch failure
    }
  }
}

function ensureDailyRefresh(state: StoredCalendarArchive, todayKey: string): {
  next: StoredCalendarArchive;
  dirty: boolean;
} {
  if (!todayKey || state.dailyFreeDate === todayKey) {
    return { next: state, dirty: false };
  }

  const alreadyGranted = state.grantedDailyDates.includes(todayKey);
  const nextGranted = alreadyGranted
    ? state.grantedDailyDates
    : [...state.grantedDailyDates, todayKey].slice(-45);

  // Prune earnCountsByDate to keep storage compact
  const prunedEarns: Record<string, { divination: number; journal: number }> = {};
  for (const key of Object.keys(state.earnCountsByDate).slice(-14)) {
    prunedEarns[key] = state.earnCountsByDate[key];
  }

  return {
    dirty: true,
    next: {
      ...state,
      dailyFreeDate: todayKey,
      dailyFreeRemaining: alreadyGranted ? state.dailyFreeRemaining : DAILY_FREE_EXCAVATION_PASSES,
      grantedDailyDates: nextGranted,
      earnCountsByDate: prunedEarns,
    },
  };
}

function toSnapshot(state: StoredCalendarArchive, todayKey: string): CalendarWalletSnapshot {
  const earned = state.earnCountsByDate[todayKey] ?? { divination: 0, journal: 0 };
  return {
    todayKey,
    dailyFreeRemaining: state.dailyFreeRemaining,
    bonusPasses: state.bonusPasses,
    totalPasses: state.dailyFreeRemaining + state.bonusPasses,
    discoveredDates: new Set(state.discoveredDates),
    earnedToday: {
      divination: earned.divination ?? 0,
      journal: earned.journal ?? 0,
    },
  };
}

export function getCalendarWallet(todayKey: string): CalendarWalletSnapshot {
  const raw = readRawState();
  const { next, dirty } = ensureDailyRefresh(raw, todayKey);
  if (dirty) writeRawState(next);
  return toSnapshot(next, todayKey);
}

export function isDateDiscoveredOrToday(
  dateKey: string,
  todayKey: string,
  wallet?: CalendarWalletSnapshot
): boolean {
  if (dateKey < EXHIBITION_EPOCH_KEY || dateKey > todayKey) return false;
  if (dateKey === todayKey) return true;
  const snap = wallet ?? getCalendarWallet(todayKey);
  return snap.discoveredDates.has(dateKey);
}

export function markTodayDiscovered(todayKey: string): CalendarWalletSnapshot {
  const raw = readRawState();
  const { next } = ensureDailyRefresh(raw, todayKey);
  if (todayKey >= EXHIBITION_EPOCH_KEY && !next.discoveredDates.includes(todayKey)) {
    const updated: StoredCalendarArchive = {
      ...next,
      discoveredDates: [...next.discoveredDates, todayKey],
    };
    writeRawState(updated);
    return toSnapshot(updated, todayKey);
  }
  return toSnapshot(next, todayKey);
}

export function excavatePastDate(
  dateKey: string,
  todayKey: string
): {
  ok: boolean;
  reason: 'ok' | 'already' | 'future_or_epoch' | 'no_passes';
  wallet: CalendarWalletSnapshot;
} {
  const raw = readRawState();
  const { next } = ensureDailyRefresh(raw, todayKey);

  if (dateKey < EXHIBITION_EPOCH_KEY || dateKey > todayKey) {
    return { ok: false, reason: 'future_or_epoch', wallet: toSnapshot(next, todayKey) };
  }

  if (dateKey === todayKey) {
    const updated = markTodayDiscovered(todayKey);
    return { ok: true, reason: 'already', wallet: updated };
  }

  if (next.discoveredDates.includes(dateKey)) {
    return { ok: true, reason: 'already', wallet: toSnapshot(next, todayKey) };
  }

  const total = next.dailyFreeRemaining + next.bonusPasses;
  if (total <= 0) {
    return { ok: false, reason: 'no_passes', wallet: toSnapshot(next, todayKey) };
  }

  const nextDaily = next.dailyFreeRemaining > 0 ? next.dailyFreeRemaining - 1 : 0;
  const nextBonus = next.dailyFreeRemaining > 0 ? next.bonusPasses : Math.max(0, next.bonusPasses - 1);

  const updated: StoredCalendarArchive = {
    ...next,
    dailyFreeRemaining: nextDaily,
    bonusPasses: nextBonus,
    discoveredDates: [...next.discoveredDates, dateKey],
  };
  writeRawState(updated);
  return { ok: true, reason: 'ok', wallet: toSnapshot(updated, todayKey) };
}

export function awardExcavationPass(
  source: RewardSource,
  todayKey: string
): {
  awarded: boolean;
  reason: 'awarded' | 'daily_cap' | 'wallet_full';
  wallet: CalendarWalletSnapshot;
} {
  const raw = readRawState();
  const { next } = ensureDailyRefresh(raw, todayKey);
  const currentEarn = next.earnCountsByDate[todayKey] ?? { divination: 0, journal: 0 };

  if (currentEarn[source] >= MAX_DAILY_EARN_PER_SOURCE) {
    return { awarded: false, reason: 'daily_cap', wallet: toSnapshot(next, todayKey) };
  }
  if (next.bonusPasses >= MAX_BONUS_PASSES) {
    return { awarded: false, reason: 'wallet_full', wallet: toSnapshot(next, todayKey) };
  }

  const updated: StoredCalendarArchive = {
    ...next,
    bonusPasses: next.bonusPasses + 1,
    earnCountsByDate: {
      ...next.earnCountsByDate,
      [todayKey]: {
        ...currentEarn,
        [source]: currentEarn[source] + 1,
      },
    },
  };
  writeRawState(updated);
  return { awarded: true, reason: 'awarded', wallet: toSnapshot(updated, todayKey) };
}

export function subscribeCalendarWallet(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onEvent = () => listener();
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener(CALENDAR_WALLET_EVENT, onEvent);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CALENDAR_WALLET_EVENT, onEvent);
    window.removeEventListener('storage', onStorage);
  };
}

export function resetCalendarArchiveForTest(): void {
  memoryStore = createEmptyState();
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}
