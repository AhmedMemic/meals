// Watches local writes so they can be mirrored to the family's shared database.
// Kept free of Firebase: it is installed on every MealsDb, sync on or off.
import Dexie, { type Table, type Transaction } from 'dexie';

/** Tables shared between the family's phones. Sales stay per phone (each loads deals.json). */
export const SYNCED_TABLES = ['meals', 'plan', 'weeks', 'list', 'catalog', 'categories', 'prices'] as const;
export type SyncedTable = (typeof SYNCED_TABLES)[number];

/** Tables with number ids (`++id`). */
const NUMBER_ID_TABLES: readonly SyncedTable[] = ['plan', 'weeks', 'list', 'prices'];

export type Key = string | number;
export type ChangeListener = (table: SyncedTable, key: Key) => void;

/**
 * A random id instead of 1, 2, 3…: two phones adding entries at the same time
 * would otherwise both create entry 7.
 */
export function newNumberId(): number {
  return 1 + Math.floor(Math.random() * (Number.MAX_SAFE_INTEGER - 1));
}

const REMOTE = Symbol('remote');

/** Runs writes that came from the other phone: they are not sent back. */
export function markRemote(tx: Transaction | null) {
  if (tx) (tx as unknown as Record<symbol, boolean>)[REMOTE] = true;
}

function isRemote(tx: Transaction): boolean {
  let t: Transaction | null = tx;
  while (t) {
    if ((t as unknown as Record<symbol, boolean>)[REMOTE]) return true;
    t = (t as unknown as { parent?: Transaction }).parent ?? null;
  }
  return false;
}

/** Gives number-id tables random ids and reports every local change to `listener()`. */
export function installTracking(db: Dexie, listener: () => ChangeListener | null) {
  for (const name of SYNCED_TABLES) {
    const table = db.table(name) as Table<unknown, Key>;
    const numberIds = NUMBER_ID_TABLES.includes(name);
    const report = (tx: Transaction, key: Key) => {
      const l = listener();
      if (l && !isRemote(tx)) l(name, key);
    };
    table.hook('creating', function (primKey, _obj, tx) {
      this.onsuccess = (key) => report(tx, key);
      if (numberIds && primKey === undefined) return newNumberId();
      return undefined;
    });
    table.hook('updating', function (_mods, primKey, _obj, tx) {
      this.onsuccess = () => report(tx, primKey);
    });
    table.hook('deleting', function (primKey, _obj, tx) {
      this.onsuccess = () => report(tx, primKey);
    });
  }
}

/** Firestore document id for a row: `plan~123`, `meals~s-burek`. */
export function docId(table: SyncedTable, key: Key): string {
  return `${table}~${encodeURIComponent(String(key))}`;
}
