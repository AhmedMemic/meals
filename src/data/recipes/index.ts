import { BAKED_RECIPES } from './baked';
import { COOKED_RECIPES } from './cooked';
import { FIRST_RECIPES } from './first';
import { LIGHT_RECIPES } from './light';

/** Step-by-step recipes for the starter meals, by meal id without "s-". */
export const RECIPES: Record<string, string[]> = {
  ...FIRST_RECIPES,
  ...COOKED_RECIPES,
  ...BAKED_RECIPES,
  ...LIGHT_RECIPES,
};

/** "1. …\n2. …" — the text that goes into a meal's notes ("Priprema"). */
export function recipeText(steps: string[]): string {
  return steps.map((step, i) => `${i + 1}. ${step}`).join('\n');
}
