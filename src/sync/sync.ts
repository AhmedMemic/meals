// Family sharing: entry points for the app. Firebase is only downloaded once sharing is on.
import { db } from '../db/db';
import { getItem, setItem } from '../lib/storage';
import type { Key, SyncedTable } from './tracker';

type Engine = typeof import('./firebase');
let engine: Promise<Engine> | null = null;
const load = () => (engine ??= import('./firebase'));

/** On app start: reconnects if sharing is on. Changes made before Firebase is loaded are kept. */
let begun = false;

export function startSync() {
  if (begun || getItem('sync') !== '1') return;
  begun = true;
  const early: [SyncedTable, Key][] = [];
  if (getItem('syncSince')) db.onLocalChange = (t, k) => early.push([t, k]);
  void load().then((m) => m.start(early));
}

export async function signIn() {
  setItem('sync', '1');
  const m = await load();
  m.start([]);
  await m.signIn();
}

export async function signOut() {
  const m = await load();
  await m.signOut();
}
