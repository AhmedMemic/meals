import type { Ingredient, Meal, MealKind, Unit } from '../types';
import { normalizeKey } from '../lib/units';
import { STARTER_CATALOG } from './catalog';

// Amounts are for the whole pot / tray for our family (2 adults), not per person.
// Ingredient names must match a catalog item (checked by a test), so the
// category comes from the catalog and the same ingredient always merges.

const byKey = new Map(STARTER_CATALOG.map((c) => [normalizeKey(c.name), c]));

export function i(name: string, amount: number, unit: Unit): Ingredient {
  return { name, amount, unit, category: byKey.get(normalizeKey(name))?.category ?? 'ostalo' };
}

/** "Some" of a basic item (so, biber, ulje…). */
export function z(...names: string[]): Ingredient[] {
  return names.map((name) => {
    const c = byKey.get(normalizeKey(name));
    return { name, amount: null, unit: c?.unit ?? 'kom', category: c?.category ?? 'ostalo' };
  });
}

export interface Opts {
  days?: number;
  forBaby?: boolean;
  notes?: string;
}

export function m(id: string, name: string, kind: MealKind, ingredients: Ingredient[], opts: Opts = {}): Meal {
  return {
    id: `s-${id}`,
    name,
    kind,
    days: opts.days ?? 1,
    ingredients,
    notes: opts.notes ?? '',
    favourite: false,
    hidden: false,
    forBaby: opts.forBaby ?? false,
    builtin: true,
  };
}

