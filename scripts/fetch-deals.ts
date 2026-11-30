// Weekly sales check, run by the GitHub Action every Thursday at noon:
// Claude Code (on the family's Claude subscription, CLAUDE_CODE_OAUTH_TOKEN) reads each
// store's current sales in CITY and this writes public/deals.json.
// Stores that fail keep last week's sales (the workflow downloads the live file first).
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { STARTER_CATALOG } from '../src/data/catalog';
import { CITY, SALE_STORES, type Store } from '../src/data/stores';
import { today } from '../src/lib/dates';
import { BROWSE_SCHEMA, DEALS_SCHEMA, MAX_FLYER_IMAGES, browsePrompt, imagesPrompt, parseJson } from '../src/lib/dealsPrompt';
import { fetchIssuuCatalogs } from '../src/lib/issuu';
import { cleanDeals, type RawDeal } from '../src/lib/prices';
import { normalizeKey } from '../src/lib/units';
import { parseWeeklyDeals, type WeeklyDeals } from '../src/lib/weeklyDeals';
import type { CatalogItem, Deal } from '../src/types';

const OUT = 'public/deals.json';
const MODEL = 'claude-opus-5-5';
/** Catalog pages read in one Claude call. */
const PAGES_PER_CALL = 10;
/** Claude calls at the same time (the subscription has usage limits). */
const PARALLEL = 3;
const city = process.env.CITY || CITY;

if (!process.env.CLAUDE_CODE_OAUTH_TOKEN) {
  console.log("CLAUDE_CODE_OAUTH_TOKEN is not set: keeping last week's sales.");
  process.exit(0);
}

const catalog: CatalogItem[] = STARTER_CATALOG.map((s) => ({
  key: normalizeKey(s.name),
  name: s.name,
  category: s.category,
  staple: s.staple ?? false,
  groups: s.groups ?? [],
  useCount: 0,
  lastUsed: 0,
}));

let running = 0;
const waiting: (() => void)[] = [];

/** Runs one headless Claude Code prompt in `cwd` and returns its structured answer. */
async function claude<T>(prompt: string, tools: string, schema: object, cwd: string): Promise<T> {
  if (running >= PARALLEL) await new Promise<void>((go) => waiting.push(go));
  running++;
  try {
    const args = ['-p', '--output-format', 'json', '--model', MODEL, '--tools', tools, '--allowedTools', tools];
    args.push('--json-schema', JSON.stringify(schema), '--no-session-persistence');
    const stdout = await new Promise<string>((resolve, reject) => {
      const child = spawn('claude', args, { cwd, stdio: ['pipe', 'pipe', 'inherit'], timeout: 20 * 60_000 });
      let out = '';
      child.stdout.on('data', (b: Buffer) => (out += b));
      child.on('error', reject);
      child.on('close', (code) => (code === 0 ? resolve(out) : reject(new Error(`claude exited with ${code}: ${out.slice(0, 300)}`))));
      child.stdin.end(prompt);
    });
    const res = JSON.parse(stdout) as { is_error?: boolean; result?: string; structured_output?: T };
    if (res.is_error) throw new Error(res.result ?? 'claude failed');
    return res.structured_output ?? parseJson<T>(res.result ?? '');
  } finally {
    running--;
    waiting.shift()?.();
  }
}

/** Downloads page images into `dir`; returns the file names that worked. */
async function download(urls: string[], dir: string, prefix: string): Promise<string[]> {
  const files: string[] = [];
  for (const [i, url] of urls.entries()) {
    try {
      const res = await fetch(url);
      const type = res.headers.get('content-type') ?? '';
      if (!res.ok || !type.startsWith('image/')) continue;
      const name = `${prefix}-${String(i + 1).padStart(2, '0')}.${type.split('/')[1]!.replace('jpeg', 'jpg')}`;
      writeFileSync(join(dir, name), Buffer.from(await res.arrayBuffer()));
      files.push(name);
    } catch {
      // skip this page
    }
  }
  return files;
}

/** Reads the offers on flyer or catalog page images, a few pages per call; [] if they cannot be read. */
async function readImages(urls: string[], what: string, dir: string, prefix: string): Promise<RawDeal[]> {
  const files = await download(urls, dir, prefix);
  const chunks = Array.from({ length: Math.ceil(files.length / PAGES_PER_CALL) }, (_, i) =>
    files.slice(i * PAGES_PER_CALL, (i + 1) * PAGES_PER_CALL),
  );
  const found = await Promise.all(
    chunks.map((chunk) =>
      claude<{ deals?: RawDeal[] }>(imagesPrompt(chunk, what, catalog, today(), city), 'Read', DEALS_SCHEMA, dir).then(
        (r) => r.deals ?? [],
        (e: unknown) => {
          console.log(`  ${prefix}: pages not read (${e instanceof Error ? e.message : e})`);
          return [];
        },
      ),
    ),
  );
  return found.flat();
}

/** A store's current sales that are valid in the family's city. */
async function storeDeals(store: Store): Promise<Deal[]> {
  const dir = mkdtempSync(join(tmpdir(), `deals-${store.id}-`));
  try {
    const issuu = (
      await Promise.all((store.issuu ?? []).map((s) => fetchIssuuCatalogs(s, city).catch(() => [])))
    ).flat();
    const issuuImages = new Set(issuu.flatMap((d) => d.images));

    const browse = async (): Promise<RawDeal[]> => {
      const prompt = browsePrompt(store, catalog, today(), city, issuu.map((d) => d.doc));
      const browsed = await claude<{ deals?: RawDeal[]; images?: unknown[] }>(prompt, 'WebFetch,WebSearch', BROWSE_SCHEMA, dir);
      const images = (browsed.images ?? [])
        .filter((u): u is string => typeof u === 'string' && /^https:\/\/\S+$/.test(u))
        .filter((u) => !issuuImages.has(u))
        .slice(0, MAX_FLYER_IMAGES);
      return [...(browsed.deals ?? []), ...(await readImages(images, `current sale flyer pages from ${store.name}`, dir, 'flyer'))];
    };

    let browseFailed: { error: unknown } | null = null;
    // The catalogs are read at the same time as browsing.
    const [fromCatalogs, fromPages] = await Promise.all([
      Promise.all(
        issuu.map((d, i) => readImages(d.images, `the pages of the ${store.name} catalog "${d.doc}"`, dir, `catalog${i + 1}`)),
      ).then((r) => r.flat()),
      browse().catch((error: unknown) => {
        browseFailed = { error };
        return [] as RawDeal[];
      }),
    ]);
    // The catalogs alone are enough when browsing fails.
    if (browseFailed && !fromCatalogs.length) throw (browseFailed as { error: unknown }).error;

    const byKey = new Map(catalog.map((c) => [c.key, c]));
    return cleanDeals([...fromCatalogs, ...fromPages], store.id, byKey, Date.now());
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function readPrevious(): WeeklyDeals | null {
  try {
    return existsSync(OUT) ? parseWeeklyDeals(JSON.parse(readFileSync(OUT, 'utf8'))) : null;
  } catch {
    return null;
  }
}

const previous = readPrevious();
const out: WeeklyDeals = { generatedAt: Date.now(), city, stores: {} };
let failed = 0;

await Promise.all(
  SALE_STORES.map(async (store) => {
    try {
      out.stores[store.id] = await storeDeals(store);
      console.log(`${store.name}: ${out.stores[store.id]!.length} sales`);
    } catch (e) {
      failed++;
      console.log(`${store.name}: failed (${e instanceof Error ? e.message : e}), keeping last week's`);
      const old = previous?.stores[store.id];
      if (old) out.stores[store.id] = old;
    }
  }),
);

writeFileSync(OUT, JSON.stringify(out));
console.log(`Wrote ${OUT} for ${city}.`);
// Fail the run only if nothing worked, so a broken token or outage is noticed.
if (failed === SALE_STORES.length) process.exit(1);
