// Mirrors the shared tables to Firestore and back. Loaded lazily (src/sync/sync.ts).
//
// Every row is one document in `rows`: { t: table, k: key, v: row, deleted, updatedAt }.
// Deleted rows stay as `deleted: true` so other phones learn about the delete. Each phone
// listens only for documents newer than what it has seen (`meals:syncSince`), so opening
// the app reads a handful of documents, not the whole database.
import Dexie from 'dexie';
import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  Timestamp,
  collection,
  doc,
  getDocsFromServer,
  initializeFirestore,
  limit,
  onSnapshot,
  persistentLocalCache,
  persistentMultipleTabManager,
  query,
  serverTimestamp,
  where,
  writeBatch,
  type FieldValue,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from '../db/db';
import { getItem, removeItem, setItem } from '../lib/storage';
import { s } from '../strings';
import { firebaseConfig } from './config';
import { getStatus, setStatus } from './status';
import { SYNCED_TABLES, docId, markRemote, type Key, type SyncedTable } from './tracker';

interface RowDoc {
  t: SyncedTable;
  k: Key;
  v: unknown;
  deleted: boolean;
  updatedAt: Timestamp | FieldValue | null;
}

// A named app keeps its sign-in apart from any other Firebase app on ahmedmemic.github.io.
const app = initializeApp(firebaseConfig, 'meals');
const auth = getAuth(app);
const fs = initializeFirestore(app, {
  // Writes made offline are kept on the phone and sent when it is back online.
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
  ignoreUndefinedProperties: true,
});
const rows = collection(fs, 'rows');

/** Firestore allows 500 writes per batch. */
const BATCH = 400;
/** Overlap when listening again, against clock differences between phones and server. */
const OVERLAP_MS = 60 * 60 * 1000;

let started = false;
let connecting = false;
let connected = false;
let stopListening: Unsubscribe | null = null;
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let applying: Promise<void> = Promise.resolve();
const pending = new Map<string, { t: SyncedTable; k: Key }>();

export function start(early: [SyncedTable, Key][]) {
  if (started) return;
  started = true;
  for (const [t, k] of early) enqueue(t, k);
  if (getItem('syncSince')) db.onLocalChange = enqueue;
  getRedirectResult(auth).catch(showError);
  onAuthStateChanged(auth, (user) => {
    if (user) void connect(user);
    else {
      disconnect();
      setStatus({ phase: 'off' });
    }
  });
  window.addEventListener('online', () => {
    if (auth.currentUser && !connected) void connect(auth.currentUser);
  });
}

export async function signIn() {
  setStatus({ phase: 'connecting' });
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    const code = errorCode(e);
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, provider);
    } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      if (!auth.currentUser) {
        removeItem('sync');
        setStatus({ phase: 'off' });
      }
    } else showError(e);
  }
}

export async function signOut() {
  disconnect();
  db.onLocalChange = null;
  pending.clear();
  for (const k of ['sync', 'syncSince', 'syncUid']) removeItem(k);
  await firebaseSignOut(auth);
  setStatus({ phase: 'off' });
}

async function connect(user: User) {
  if (connecting || connected) return;
  connecting = true;
  setStatus({ phase: 'connecting', email: user.email });
  try {
    if (getItem('syncUid') !== user.uid) removeItem('syncSince');
    let since = Number(getItem('syncSince'));
    if (!getItem('syncSince')) {
      const first = await firstConnect();
      if (first === null) {
        await signOut();
        return;
      }
      since = first;
      setItem('syncUid', user.uid);
      setItem('syncSince', String(since));
    }
    setItem('sync', '1');
    db.onLocalChange = enqueue;
    listen(since);
    connected = true;
    setStatus({ phase: 'on', email: user.email });
    scheduleFlush();
  } catch (e) {
    showError(e);
  } finally {
    connecting = false;
  }
}

function disconnect() {
  stopListening?.();
  stopListening = null;
  connected = false;
}

/**
 * The first phone to connect uploads its data; the next ones take the family's data.
 * Returns the time to listen from, or null if the person cancelled.
 */
async function firstConnect(): Promise<number | null> {
  const any = await getDocsFromServer(query(rows, limit(1)));
  if (any.empty) {
    await uploadAll();
    return Date.now();
  }
  const hasOwn = (await db.plan.count()) + (await db.list.count()) + (await db.weeks.count()) > 0;
  if (hasOwn && !confirm(s.sync.confirmReplace)) return null;
  const all = await getDocsFromServer(rows);
  let newest = 0;
  const live: RowDoc[] = [];
  all.forEach((d) => {
    const r = d.data() as RowDoc;
    newest = Math.max(newest, millis(r.updatedAt));
    if (!r.deleted && r.v) live.push(r);
  });
  const tables = SYNCED_TABLES.map((t) => db.table(t));
  await db.transaction('rw', tables, async () => {
    markRemote(Dexie.currentTransaction);
    for (const t of tables) await t.clear();
    for (const t of SYNCED_TABLES) await db.table(t).bulkPut(live.filter((r) => r.t === t).map((r) => r.v));
  });
  return newest;
}

async function uploadAll() {
  const docs: RowDoc[] = [];
  for (const t of SYNCED_TABLES) {
    const table = db.table(t);
    const keys = await table.toCollection().primaryKeys();
    const values = await table.bulkGet(keys);
    keys.forEach((k, i) => docs.push(row(t, k as Key, values[i])));
  }
  for (let i = 0; i < docs.length; i += BATCH) {
    const batch = writeBatch(fs);
    for (const r of docs.slice(i, i + BATCH)) batch.set(doc(rows, docId(r.t, r.k)), r);
    await batch.commit();
  }
}

function listen(since: number) {
  const from = Timestamp.fromMillis(Math.max(0, since - OVERLAP_MS));
  stopListening = onSnapshot(
    query(rows, where('updatedAt', '>', from)),
    (snap) => {
      const changed = snap
        .docChanges()
        .filter((c) => c.type !== 'removed' && !c.doc.metadata.hasPendingWrites)
        .map((c) => c.doc.data() as RowDoc);
      if (changed.length) applying = applying.then(() => applyRemote(changed)).catch(showError);
    },
    (e) => {
      disconnect();
      showError(e);
    },
  );
}

/** Writes changes from the other phone into the local database. */
async function applyRemote(changed: RowDoc[]) {
  // A change made here and not sent yet is newer than what the server had.
  const fresh = changed.filter((r) => !pending.has(docId(r.t, r.k)));
  const tables = [...new Set(fresh.map((r) => r.t))].map((t) => db.table(t));
  if (tables.length) {
    await db.transaction('rw', tables, async () => {
      markRemote(Dexie.currentTransaction);
      for (const r of fresh) {
        if (r.deleted || !r.v) await db.table(r.t).delete(r.k);
        else await db.table(r.t).put(r.v);
      }
    });
  }
  const newest = Math.max(...changed.map((r) => millis(r.updatedAt)));
  if (newest > Number(getItem('syncSince') ?? 0)) setItem('syncSince', String(newest));
}

function enqueue(t: SyncedTable, k: Key) {
  pending.set(docId(t, k), { t, k });
  if (connected) scheduleFlush();
}

function scheduleFlush() {
  if (flushTimer || !pending.size) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flush().catch(showError);
  }, 200);
}

/** Sends the current state of every changed row (or a delete marker). */
async function flush() {
  const items = [...pending.values()];
  const values = await Promise.all(items.map((i) => db.table(i.t).get(i.k)));
  const docs = items.map((i, n) => row(i.t, i.k, values[n]));
  for (let i = 0; i < docs.length; i += BATCH) {
    const batch = writeBatch(fs);
    for (const r of docs.slice(i, i + BATCH)) batch.set(doc(rows, docId(r.t, r.k)), r);
    // Saved on the phone right away; the promise only ends once the server has it.
    void batch.commit().catch(showError);
  }
  // Rows changed again while reading stay pending for the next flush.
  for (const i of items) {
    const id = docId(i.t, i.k);
    if (pending.get(id) === i) pending.delete(id);
  }
  scheduleFlush();
}

function row(t: SyncedTable, k: Key, v: unknown): RowDoc {
  return { t, k, v: v ?? null, deleted: v === undefined, updatedAt: serverTimestamp() };
}

function millis(t: RowDoc['updatedAt']): number {
  return t instanceof Timestamp ? t.toMillis() : 0;
}

function errorCode(e: unknown): string {
  return typeof e === 'object' && e && 'code' in e ? String((e as { code: unknown }).code) : '';
}

function showError(e: unknown) {
  const code = errorCode(e);
  console.warn('sync', e);
  const error =
    code === 'permission-denied'
      ? s.sync.notAllowed
      : code === 'unavailable' || code === 'auth/network-request-failed'
        ? s.sync.offline
        : s.sync.failed(code || String(e));
  setStatus({ ...getStatus(), phase: 'error', email: auth.currentUser?.email, error });
}
