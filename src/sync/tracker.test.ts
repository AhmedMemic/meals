import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import Dexie from 'dexie';
import { MealsDb } from '../db/db';
import { addMealToPlan, addPlanToList, clearList, deleteMeal, setChecked } from '../db/actions';
import { restoreBackup, createBackup } from '../lib/backup';
import { docId, markRemote, type Key } from './tracker';

let d: MealsDb;
let changes: string[];

beforeEach(async () => {
  d = new MealsDb(`track-${Math.random()}`);
  await d.open();
  changes = [];
  d.onLocalChange = (t, k: Key) => changes.push(`${t}:${k}`);
});
afterEach(async () => {
  d.close();
  await Dexie.delete(d.name);
});

describe('tracking local changes', () => {
  it('gives plan entries random ids and reports them', async () => {
    const meal = (await d.meals.toCollection().first())!;
    await addMealToPlan('2026-12-07', 'rucak', meal.id, 2, d);
    const entries = await d.plan.toArray();
    expect(entries).toHaveLength(2);
    for (const e of entries) {
      expect(e.id).toBeGreaterThan(1000);
      expect(changes).toContain(`plan:${e.id}`);
    }
    expect(entries.find((e) => e.sourceId)!.sourceId).toBe(entries.find((e) => !e.sourceId)!.id);
  });

  it('reports updates, bulk updates, deletes and clear', async () => {
    const meal = (await d.meals.toCollection().first())!;
    await addMealToPlan('2026-12-07', 'rucak', meal.id, 1, d);
    await addPlanToList('2026-12-07', d);
    const item = (await d.list.toCollection().first())!;
    const entry = (await d.plan.toCollection().first())!;
    expect(changes).toContain(`list:${item.id}`);

    changes = [];
    await setChecked(item.id!, true, d);
    expect(changes).toEqual([`list:${item.id}`]);

    changes = [];
    await deleteMeal(meal.id, d);
    expect(changes).toEqual(expect.arrayContaining([`plan:${entry.id}`, `meals:${meal.id}`]));

    const ids = (await d.list.toCollection().primaryKeys()).map((id) => `list:${id}`);
    expect(ids.length).toBeGreaterThan(0);
    changes = [];
    await clearList(d);
    expect(changes.sort()).toEqual(ids.sort());
  });

  it('reports a restored backup', async () => {
    const backup = await createBackup(d);
    changes = [];
    await restoreBackup(backup, d);
    expect(changes).toContain(`meals:${backup.data.meals[0]!.id}`);
  });

  it('does not report writes that came from the other phone', async () => {
    await d.transaction('rw', d.list, async () => {
      markRemote(Dexie.currentTransaction);
      await d.list.put({ id: 5, name: 'Mlijeko', key: 'mlijeko', category: 'mlijecni', qty: [], sources: [], checked: false, staple: false, createdAt: 1 });
      await d.list.delete(5);
    });
    expect(changes).toEqual([]);
  });
});

describe('docId', () => {
  it('makes safe document ids', () => {
    expect(docId('plan', 123)).toBe('plan~123');
    expect(docId('catalog', 'pavlaka 20/25%')).toBe('catalog~pavlaka%2020%2F25%25');
  });
});
