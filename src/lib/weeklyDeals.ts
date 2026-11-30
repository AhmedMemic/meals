// Sales checked every Thursday by the GitHub Action (scripts/fetch-deals.ts),
// published next to the app as deals.json.
import { db, type MealsDb } from '../db/db';
import { replaceDeals } from '../db/actions';
import { STORES, type Deal, type StoreId } from '../types';
import { toYmd } from './dates';
import { cleanDeals } from './prices';
import { getItem, setItem } from './storage';

export interface WeeklyDeals {
  /** When the check ran (ms). */
  generatedAt: number;
  city: string;
  /** Sales per store that was checked successfully. */
  stores: Partial<Record<StoreId, Omit<Deal, 'id'>[]>>;
}

export function parseWeeklyDeals(v: unknown): WeeklyDeals | null {
  const w = v as Partial<WeeklyDeals> | null;
  if (!w || typeof w.generatedAt !== 'number' || typeof w.stores !== 'object' || !w.stores) return null;
  return { generatedAt: w.generatedAt, city: typeof w.city === 'string' ? w.city : '', stores: w.stores };
}

/** Stores to take from the weekly file: all that were checked, if the file is new to this phone. */
export function storesToTake(file: WeeklyDeals, lastSeen: number): StoreId[] {
  if (file.generatedAt <= lastSeen) return [];
  return STORES.filter((s) => Array.isArray(file.stores[s]));
}

/** Loads deals.json (if newer) into this phone's sales. Quietly does nothing offline. */
export async function syncWeeklyDeals(d: MealsDb = db): Promise<number> {
  let file: WeeklyDeals | null;
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}deals.json`, { cache: 'no-store' });
    if (!res.ok) return 0;
    file = parseWeeklyDeals(await res.json());
  } catch {
    return 0;
  }
  if (!file) return 0;
  const take = storesToTake(file, Number(getItem('weeklyDeals') ?? 0));
  // Keys are checked again against this phone's catalog (it may differ from the starter one).
  const catalog = new Map((await d.catalog.toArray()).map((c) => [c.key, c]));
  let n = 0;
  for (const s of take) {
    const deals = cleanDeals(file.stores[s]!, s, catalog, file.generatedAt);
    await replaceDeals(s, deals, d);
    setItem(`dealsChecked:${s}`, toYmd(new Date(file.generatedAt)));
    n += deals.length;
  }
  setItem('weeklyDeals', String(file.generatedAt));
  return n;
}
