import { useSyncExternalStore } from 'react';
import { getItem } from '../lib/storage';

export type SyncPhase = 'off' | 'connecting' | 'on' | 'error';

export interface SyncStatus {
  phase: SyncPhase;
  email?: string | null;
  /** Shown under the sharing section when phase is 'error'. */
  error?: string;
}

let status: SyncStatus = { phase: getItem('sync') === '1' ? 'connecting' : 'off' };
const subscribers = new Set<() => void>();

export function setStatus(next: SyncStatus) {
  status = next;
  subscribers.forEach((f) => f());
}

export function getStatus(): SyncStatus {
  return status;
}

function subscribe(f: () => void) {
  subscribers.add(f);
  return () => void subscribers.delete(f);
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(subscribe, getStatus);
}
