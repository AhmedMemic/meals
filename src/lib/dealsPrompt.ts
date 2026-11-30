// Prompts and answer format for the weekly sales check (scripts/fetch-deals.ts),
// which runs Claude Code in the GitHub Action on the family's Claude subscription.
import type { CatalogItem } from '../types';
import type { Store } from '../data/stores';

/** Most flyer images Claude may hand back from browsing. */
export const MAX_FLYER_IMAGES = 24;

const nullable = (type: string) => ({ type: [type, 'null'] });

const DEAL_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['name', 'price', 'oldPrice', 'unit', 'validFrom', 'validTo', 'key'],
  properties: {
    name: { type: 'string' },
    price: { type: 'number' },
    oldPrice: nullable('number'),
    unit: { type: 'string' },
    validFrom: nullable('string'),
    validTo: nullable('string'),
    key: nullable('string'),
  },
};

export const DEALS_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['deals'],
  properties: { deals: { type: 'array', items: DEAL_SCHEMA } },
};

export const BROWSE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['deals', 'images'],
  properties: { deals: DEALS_SCHEMA.properties.deals, images: { type: 'array', items: { type: 'string' } } },
};

function catalogText(catalog: CatalogItem[]): string {
  return catalog.map((c) => c.key).join('\n');
}

const KEY_RULE =
  'For "key", pick the matching entry from the list of known items below when it is clearly the same kind of product ' +
  '(e.g. "Mlijeko Meggle 2,8% 1 l" → "mlijeko", "Pileća prsa file kg" → "piletina"); otherwise null. ' +
  'Copy the key exactly as written in the list.';

const DEAL_RULES = `For each offer give:
- name: product name as the store writes it (brand, size included)
- price: the current/sale price in KM (number, e.g. 1.85)
- oldPrice: the regular price in KM if shown, else null
- unit: what the price is for, short: "kg", "kom", "1 l", "500 g", "pak" …
- validFrom / validTo: dates of the offer as YYYY-MM-DD if stated (use the current year when no year is given), else null
- key: ${KEY_RULE}
Only food, drinks, baby products, hygiene and household cleaning items. Skip tools, furniture, clothes, electronics.`;

/** Asks Claude to browse the store's sale pages; offers shown only as pictures come back as image URLs. */
export function browsePrompt(store: Store, catalog: CatalogItem[], today: string, city: string, readDocs: string[]): string {
  const pages = store.salePages.length ? store.salePages.join('\n') : '(none, search the web)';
  const imageNote = readDocs.length
    ? `These catalogs are already being read separately; do not list their pages: ${readDocs.join(', ')}. Only list images of other current flyers.`
    : '';
  return `You check current grocery sales (akcije, vikend akcija, katalog) for a family in ${city}, Bosnia and Herzegovina.
Today is ${today}. Store: ${store.name} (Bosnia and Herzegovina).
Location matters: stores publish different catalogs and prices per city or region (FBiH, RS, Brčko).
Only include offers valid in ${city}: offers for its region or the whole country count, offers limited to other cities or regions do not.
Start with these pages:
${pages}
${store.hint ?? ''}
Use WebFetch on them and follow links to the current sale or catalog pages if needed. Use WebSearch only if the pages do not work.
Collect every product that is on sale now or later this week. Ignore offers that already ended.

${DEAL_RULES}

If some current offers are published only as images (flyer or catalog pages), also list up to ${MAX_FLYER_IMAGES} direct image URLs (.jpg, .png, .webp) of those current pages in "images". ${imageNote}

Known items:
${catalogText(catalog)}`;
}

/** Asks Claude to read the offers on downloaded flyer or catalog page images. */
export function imagesPrompt(files: string[], what: string, catalog: CatalogItem[], today: string, city: string): string {
  return `Read each of these image files with the Read tool: ${files.join(', ')}.
They are ${what} for ${city} (Bosnia and Herzegovina). Today is ${today}. List the offers on them.
An offer's own dates (e.g. "Akcija vrijedi 20.10-28.10.2026.") count over the dates of the whole flyer. Skip offers that already ended.

${DEAL_RULES}

Known items:
${catalogText(catalog)}`;
}

/** Parses JSON, also when it is wrapped in a sentence or a ``` block. */
export function parseJson<T>(text: string): T {
  try {
    return JSON.parse(text) as T;
  } catch {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1)) as T;
      } catch {
        // fall through
      }
    }
    throw new Error(`unreadable answer: ${text.slice(0, 200)}`);
  }
}
