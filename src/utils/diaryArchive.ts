import { LangCode } from '../types/oracle';
import { JournalScene } from './journalScene';
import { OracleReplyCategory } from './oracleReply';

export interface DiaryArchiveEntry {
  id: string;
  dateKey: string; // Local YYYY-MM-DD
  createdAt: number;
  timeLabel: string; // Local HH:MM
  ganZhi: string;
  cityLabel: string;
  distanceLabel: string;
  lang: LangCode;
  sentence: string;
  scene: JournalScene;
  replyCategory: OracleReplyCategory;
  gifBlob?: Blob;
}

const DB_NAME = 'anyang_diary_db';
const DB_VERSION = 1;
const STORE_NAME = 'entries';

const memoryFallback = new Map<string, DiaryArchiveEntry>();

export function formatDateKey(year: number, monthIndex0: number, day: number): string {
  return `${year}-${String(monthIndex0 + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function openDiaryDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('dateKey', 'dateKey', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveDiaryEntry(
  payload: Omit<DiaryArchiveEntry, 'id'>
): Promise<DiaryArchiveEntry> {
  const entry: DiaryArchiveEntry = {
    ...payload,
    id: `${payload.dateKey}-${payload.createdAt}-${Math.random().toString(36).slice(2, 7)}`,
  };
  memoryFallback.set(entry.id, entry);

  const db = await openDiaryDb();
  if (!db) return entry;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(entry);
      tx.oncomplete = () => {
        db.close();
        resolve(entry);
      };
      tx.onerror = () => {
        db.close();
        resolve(entry);
      };
    } catch {
      db.close();
      resolve(entry);
    }
  });
}

export async function listDiaryEntriesByDate(dateKey: string): Promise<DiaryArchiveEntry[]> {
  const db = await openDiaryDb();
  if (!db) {
    return Array.from(memoryFallback.values())
      .filter((item) => item.dateKey === dateKey)
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const idx = tx.objectStore(STORE_NAME).index('dateKey');
      const req = idx.getAll(IDBKeyRange.only(dateKey));
      req.onsuccess = () => {
        db.close();
        const rows = (req.result as DiaryArchiveEntry[]) || [];
        resolve(rows.sort((a, b) => b.createdAt - a.createdAt));
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    } catch {
      db.close();
      resolve([]);
    }
  });
}

export async function listAllDiaryEntries(): Promise<DiaryArchiveEntry[]> {
  const db = await openDiaryDb();
  if (!db) {
    return Array.from(memoryFallback.values()).sort((a, b) => b.createdAt - a.createdAt);
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        db.close();
        const rows = (req.result as DiaryArchiveEntry[]) || [];
        resolve(rows.sort((a, b) => b.createdAt - a.createdAt));
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    } catch {
      db.close();
      resolve([]);
    }
  });
}

export async function listMonthEntryCounts(
  year: number,
  monthIndex0: number
): Promise<Record<string, number>> {
  const prefix = `${year}-${String(monthIndex0 + 1).padStart(2, '0')}-`;
  const all = await listAllDiaryEntries();
  const counts: Record<string, number> = {};
  for (const item of all) {
    if (item.dateKey.startsWith(prefix)) {
      counts[item.dateKey] = (counts[item.dateKey] ?? 0) + 1;
    }
  }
  return counts;
}

export async function deleteDiaryEntry(id: string): Promise<void> {
  memoryFallback.delete(id);
  const db = await openDiaryDb();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}
