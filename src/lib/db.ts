import { DEFAULT_EXAM_CONFIG } from '../data/config';
import type {
  ActiveSimulationSession,
  AppSettings,
  BackupPayload,
  DailyActivity,
  QuestionAttempt,
  SimulationHistoryItem,
} from '../types';

const DB_NAME = 'smart-cat-cpns-2027-db';
const DB_VERSION = 1;

const STORES = {
  ATTEMPTS: 'attempts',
  SIMULATIONS: 'simulations',
  DAILY: 'daily',
  META: 'meta',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  textScale: 'normal',
  soundEnabled: true,
  dailyQuestionTarget: 25,
  instantExplanation: true,
  userName: 'Pejuang ASN',
  examConfig: DEFAULT_EXAM_CONFIG,
};

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak tersedia pada browser ini.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.ATTEMPTS)) {
        db.createObjectStore(STORES.ATTEMPTS, { keyPath: 'questionId' });
      }
      if (!db.objectStoreNames.contains(STORES.SIMULATIONS)) {
        db.createObjectStore(STORES.SIMULATIONS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.DAILY)) {
        db.createObjectStore(STORES.DAILY, { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains(STORES.META)) {
        db.createObjectStore(STORES.META, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAllFromStore<T>(storeName: string): Promise<T[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as T[]) || []);
    req.onerror = () => reject(req.error);
  });
}

async function putInStore<T>(storeName: string, value: T): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.put(value);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function getMeta<T>(key: string, fallback: T): Promise<T> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES.META, 'readonly');
    const store = tx.objectStore(STORES.META);
    const req = store.get(key);
    req.onsuccess = () => {
      const result = req.result as { key: string; value: T } | undefined;
      resolve(result ? result.value : fallback);
    };
    req.onerror = () => reject(req.error);
  });
}

async function setMeta<T>(key: string, value: T): Promise<void> {
  await putInStore(STORES.META, { key, value });
}

export async function loadAppState() {
  const [attempts, simulations, dailyActivities, settings, completedModules, bookmarkedModules, activeSession] =
    await Promise.all([
      getAllFromStore<QuestionAttempt>(STORES.ATTEMPTS),
      getAllFromStore<SimulationHistoryItem>(STORES.SIMULATIONS),
      getAllFromStore<DailyActivity>(STORES.DAILY),
      getMeta<AppSettings>('settings', DEFAULT_SETTINGS),
      getMeta<string[]>('completedModules', []),
      getMeta<string[]>('bookmarkedModules', []),
      getMeta<ActiveSimulationSession | null>('activeSession', null),
    ]);

  const sortedSimulations = [...simulations].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  return {
    attempts,
    simulations: sortedSimulations,
    dailyActivities,
    settings: { ...DEFAULT_SETTINGS, ...settings, examConfig: { ...DEFAULT_EXAM_CONFIG, ...settings.examConfig } },
    completedModules,
    bookmarkedModules,
    activeSession,
  };
}

export async function saveQuestionAttempt(attempt: QuestionAttempt): Promise<void> {
  await putInStore(STORES.ATTEMPTS, attempt);
}

export async function saveDailyActivity(activity: DailyActivity): Promise<void> {
  await putInStore(STORES.DAILY, activity);
}

export async function saveSimulationResult(sim: SimulationHistoryItem): Promise<void> {
  await putInStore(STORES.SIMULATIONS, sim);
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await setMeta('settings', settings);
}

export async function saveCompletedModules(ids: string[]): Promise<void> {
  await setMeta('completedModules', ids);
}

export async function saveBookmarkedModules(ids: string[]): Promise<void> {
  await setMeta('bookmarkedModules', ids);
}

export async function saveActiveSession(session: ActiveSimulationSession | null): Promise<void> {
  await setMeta('activeSession', session);
}

export async function exportBackupJSON(): Promise<BackupPayload> {
  const state = await loadAppState();
  return {
    appName: 'SMART CAT CPNS 2027',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    settings: state.settings,
    attempts: state.attempts,
    completedModules: state.completedModules,
    bookmarkedModules: state.bookmarkedModules,
    dailyActivities: state.dailyActivities,
    simulations: state.simulations,
  };
}

export async function importBackupJSON(rawText: string): Promise<BackupPayload> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Format file JSON tidak valid.');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Struktur data backup tidak dikenali.');
  }

  const data = parsed as Partial<BackupPayload>;
  if (data.appName !== 'SMART CAT CPNS 2027' || !Array.isArray(data.attempts) || !Array.isArray(data.simulations)) {
    throw new Error('File bukan backup resmi SMART CAT CPNS 2027 atau strukturnya tidak lengkap.');
  }

  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORES.ATTEMPTS, STORES.SIMULATIONS, STORES.DAILY, STORES.META], 'readwrite');
    tx.objectStore(STORES.ATTEMPTS).clear();
    tx.objectStore(STORES.SIMULATIONS).clear();
    tx.objectStore(STORES.DAILY).clear();
    tx.objectStore(STORES.META).clear();

    for (const item of data.attempts || []) {
      if (item && typeof item.questionId === 'string') {
        tx.objectStore(STORES.ATTEMPTS).put(item);
      }
    }
    for (const sim of data.simulations || []) {
      if (sim && typeof sim.id === 'string') {
        tx.objectStore(STORES.SIMULATIONS).put(sim);
      }
    }
    for (const day of data.dailyActivities || []) {
      if (day && typeof day.date === 'string') {
        tx.objectStore(STORES.DAILY).put(day);
      }
    }

    const mergedSettings: AppSettings = {
      ...DEFAULT_SETTINGS,
      ...(data.settings || {}),
      examConfig: {
        ...DEFAULT_EXAM_CONFIG,
        ...(data.settings?.examConfig || {}),
      },
    };
    tx.objectStore(STORES.META).put({ key: 'settings', value: mergedSettings });
    tx.objectStore(STORES.META).put({ key: 'completedModules', value: data.completedModules || [] });
    tx.objectStore(STORES.META).put({ key: 'bookmarkedModules', value: data.bookmarkedModules || [] });
    tx.objectStore(STORES.META).put({ key: 'activeSession', value: null });

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  return exportBackupJSON();
}

export async function resetAllData(): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORES.ATTEMPTS, STORES.SIMULATIONS, STORES.DAILY, STORES.META], 'readwrite');
    tx.objectStore(STORES.ATTEMPTS).clear();
    tx.objectStore(STORES.SIMULATIONS).clear();
    tx.objectStore(STORES.DAILY).clear();
    tx.objectStore(STORES.META).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getStorageInfo(): Promise<{
  usedBytes: number;
  quotaBytes: number;
  recordsCount: number;
}> {
  const state = await loadAppState();
  const recordsCount =
    state.attempts.length +
    state.simulations.length +
    state.dailyActivities.length +
    state.completedModules.length;

  let usedBytes = new Blob([JSON.stringify(state)]).size;
  let quotaBytes = 50 * 1024 * 1024;

  if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      if (typeof est.usage === 'number') usedBytes = Math.max(usedBytes, est.usage);
      if (typeof est.quota === 'number') quotaBytes = est.quota;
    } catch {
      // ignore fallback
    }
  }

  return { usedBytes, quotaBytes, recordsCount };
}
