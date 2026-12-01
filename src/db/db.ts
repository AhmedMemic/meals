import Dexie, { type Table, type Transaction } from 'dexie';
import type { CatalogItem, Category, Deal, ListItem, Meal, PlanEntry, PriceRecord, SavedWeek } from '../types';
import { STARTER_CATEGORIES } from '../data/categories';
import { STARTER_CATALOG } from '../data/catalog';
import { MORE_MEALS, NOTES_BEFORE_RECIPES, STARTER_MEALS } from '../data/meals';
import { normalizeKey } from '../lib/units';
import { installTracking, type ChangeListener } from '../sync/tracker';

// Shared origin with other apps (e.g. "corner" from /workout/): never reuse that name.
export const DB_NAME = 'meals';

export class MealsDb extends Dexie {
  meals!: Table<Meal, string>;
  plan!: Table<PlanEntry, number>;
  weeks!: Table<SavedWeek, number>;
  list!: Table<ListItem, number>;
  catalog!: Table<CatalogItem, string>;
  categories!: Table<Category, string>;
  prices!: Table<PriceRecord, number>;
  deals!: Table<Deal, number>;

  constructor(name = DB_NAME) {
    super(name);
    // Schema changes: add a new version(n). Never edit an existing version.
    this.version(1).stores({
      meals: 'id, name',
      plan: '++id, date, mealId, sourceId',
      weeks: '++id, name',
      list: '++id, key',
      catalog: 'key, useCount',
      categories: 'id, order',
    });
    this.version(2).stores({
      prices: '++id, key, store, date',
      deals: '++id, store, key',
    });
    // v3: the family's longer meal list (and the catalog items it needs) for phones that already have data.
    this.version(3).stores({}).upgrade((tx) => addMissingStarters(tx, MORE_MEALS));
    // v4: step-by-step recipes in "Priprema" for starter meals whose notes the family has not edited.
    this.version(4).stores({}).upgrade((tx) => addRecipes(tx));
    this.on('populate', (tx) => seed(tx));
    installTracking(this, () => this.onLocalChange);
  }

  /** Set while family sharing is on: every local change of a shared table is reported here. */
  onLocalChange: ChangeListener | null = null;
}

export function starterCatalog(): CatalogItem[] {
  return STARTER_CATALOG.map((s) => ({
    key: normalizeKey(s.name),
    name: s.name,
    category: s.category,
    unit: s.unit,
    staple: s.staple ?? false,
    groups: s.groups ?? [],
    useCount: 0,
    lastUsed: 0,
  }));
}

function seed(tx: Transaction) {
  void tx.table('categories').bulkAdd(STARTER_CATEGORIES);
  void tx.table('catalog').bulkAdd(starterCatalog());
  void tx.table('meals').bulkAdd(STARTER_MEALS);
}

/** Adds starter catalog items and the given meals that the database does not have yet. */
async function addMissingStarters(tx: Transaction, meals: Meal[]) {
  const catalog = tx.table<CatalogItem, string>('catalog');
  const haveKeys = new Set(await catalog.toCollection().primaryKeys());
  await catalog.bulkAdd(starterCatalog().filter((c) => !haveKeys.has(c.key)));
  const mealTable = tx.table<Meal, string>('meals');
  const haveIds = new Set(await mealTable.toCollection().primaryKeys());
  await mealTable.bulkAdd(meals.filter((m) => !haveIds.has(m.id)));
}

async function addRecipes(tx: Transaction) {
  const meals = tx.table<Meal, string>('meals');
  const starters = new Map(STARTER_MEALS.map((m) => [m.id, m]));
  await meals.toCollection().modify((meal) => {
    const starter = starters.get(meal.id);
    const before = NOTES_BEFORE_RECIPES.get(meal.id);
    if (!starter || before === undefined) return;
    if (meal.notes.trim() === '' || meal.notes.trim() === before.trim()) meal.notes = starter.notes;
  });
}

export const db = new MealsDb();
