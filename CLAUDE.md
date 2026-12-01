# Jela — family meal plan + shopping list

Personal PWA for Ahmed's family (2 adults + baby): pick meals for the week, turn
them into a shopping list grouped by store category, tick items off in the shop.
Used mainly on an Android phone (Chrome, installed to the home screen), ~390 px wide.
Live at https://ahmedmemic.github.io/meals/ (repo `AhmedMemic/meals`).

## Commands
- `npm run dev` — dev server (http://localhost:5173/meals/)
- `npm test` — Vitest (pure logic, db with fake-indexeddb, starter data)
- `npm run build` — `tsc` + Vite build into `dist/`
- `npm run icons` — regenerate PWA icons from `public/icon.svg` (commit the PNGs)
- Always run `npm test && npm run build` before a commit. Commit/push only when asked.

## Deploy
`.github/workflows/deploy.yml`: on push to `main` runs `npm ci`, `npm test`,
`npm run build` and deploys `dist/` to GitHub Pages (Pages source = "GitHub Actions").
Every deploy re-publishes the live `deals.json`; on Thursdays 11:00 UTC (cron, noon in Sarajevo) and on a
manual run with "check_sales" it first runs `npm run deals` (`scripts/fetch-deals.ts`: headless
Claude Code on the family's Claude subscription, repo secret `CLAUDE_CODE_OAUTH_TOKEN` from
`claude setup-token`, `CITY`) to refresh it. There is no paid API key anywhere. `public/deals.json` is gitignored.

## Shared-origin rules (IMPORTANT)
All GitHub Pages apps share the origin `https://ahmedmemic.github.io`
(e.g. the workout app at `/workout/` uses IndexedDB `corner`). So:
- IndexedDB name is `meals` (`src/db/db.ts`). Never `corner`, never rename it.
- Vite `base: '/meals/'`; PWA `start_url`, `scope` and `id` = `/meals/`.
- localStorage keys go through `src/lib/storage.ts`, which adds the `meals:` prefix.

## Stack
Vite + React 18 + TypeScript (strict), react-router-dom with **HashRouter**
(Pages has no SPA fallback), vite-plugin-pwa (autoUpdate, Workbox precache),
Dexie + dexie-react-hooks (`useLiveQuery`), self-hosted Manrope via @fontsource
(latin + latin-ext subsets only, for č ć š ž đ), plain CSS: tokens in
`src/styles/tokens.css`, shared classes in `global.css`, CSS Modules per component.
No AI SDK in the app. Firebase (Auth + Firestore) for family sharing, loaded lazily.
No other dependencies unless clearly worth it.

## Layout
- `src/strings.ts` — **all UI text** (Bosnian only, no i18n system).
- `src/types.ts` — data model (Meal, PlanEntry, ListItem, CatalogItem, Category, units).
- `src/data/` — starter categories, store catalog and meals (typed, checked by `data.test.ts`);
  `stores.ts` — stores and their sale pages.
- `src/lib/` — pure logic: `dates`, `units` (combine/convert/parse amounts),
  `list` (plan → list drafts, merging, grouping, share text), `plan`, `backup`, `storage`,
  `prices` (sales cleaning, grouping, latest prices).
- `src/lib/dealsPrompt.ts` — prompts and JSON schemas for the weekly sales check;
  `src/lib/issuu.ts` — Issuu catalog pages (both used only by `scripts/fetch-deals.ts`).
- `src/db/db.ts` — Dexie schema + first-run seeding; `src/db/actions.ts` — all writes.
- `src/pages/` — Plan, Lista, Akcije, Jela, MealEdit, Više; `src/components/` — small UI pieces.

## Conventions
- **Dexie schema:** changes always get a new `this.version(n)`; never edit an old
  version (real data lives in it). Starter data is seeded only on first open
  (`populate`); "Vrati obrisana početna jela" re-adds missing starter meals. New starter meals
  for phones that already have data go in a new version's `upgrade` (v3: `MORE_MEALS` in
  `src/data/moreMeals.ts`, plus missing catalog items); deleted meals stay deleted.
- All meals are halal (no pork, no alcohol). Untried meals are kept on purpose.
- Every starter meal has numbered recipe steps in `src/data/recipes/` (by meal id without `s-`; a test
  checks all meals have one). `meals.ts` puts them in `notes` ("Priprema"); v4 adds them on phones
  only where the notes were not edited (`NOTES_BEFORE_RECIPES`).
- **Dates** are local `YYYY-MM-DD` strings (`src/lib/dates.ts`); never `toISOString()`.
  Weeks start on Monday.
- Ingredient amounts are for the **whole pot**, not per person. `amount: null` = "some"
  (so, biber). g/kg and ml/l are combined (stored as g/ml); other units are listed side by side.
- Starter meal ingredient names must match a catalog item (same category) so items merge.
- Basic items (`staple` in the catalog: so, ulje, brašno…) land in "Provjeri kod kuće",
  not in the normal list.
- Multi-day meals (pita, čorba): one cooked entry + leftover entries (`sourceId`) on the
  next days; leftovers add nothing to the list.
- Meal page (`/jela/:id`, edit form at `/jela/:id/uredi`): ingredients as a checklist; ticks are
  saved in `Meal.have` (ingredient keys, backed up). "Dodaj u listu šta fali" adds the unticked ones.
- Plan → list is explicit ("Dodaj plan u listu"); entries get `inList` so they are not added twice.
- Backup: JSON export via share sheet (falls back to .txt, then download); import accepts
  both; reminder after 7 days (`meals:lastBackup`).
- **Sales (Akcije):** only from the weekly check: the phone never calls Claude (no API key, no
  receipt reading; prices are entered by hand in the item sheet). The check runs Claude Code once to
  browse each store's sale pages (WebFetch/WebSearch) and once per 10 downloaded catalog/flyer pages
  (Read), each with `--json-schema`; model `claude-opus-5-5`. Sales are matched to catalog keys
  (Claude picks the key, `prices.ts` verifies it). Prices are backed up, sales are not.
- **Location:** catalogs and prices differ by city/region (FBiH, RS). Claude only keeps offers
  valid in the city (`CITY` in `stores.ts`, Sarajevo; the Action's `CITY` env overrides it). Bingo's FBiH
  catalog is `kataloska-akcija-305`, its Thursday–Sunday weekend catalog `vikend-akcija-500`; Mercator lists its catalogs per city on `akcije/katalozi/?kcity=<n>`
  (Sarajevo = 1, regional versions I/II/III). Both are Issuu flipbooks: `src/lib/issuu.ts` finds the
  documents (`Store.issuu`, filtered by document name) and their public page images
  (`image.isu.pub/<id>/jpg/page_<n>.jpg`); the Action downloads them and Claude reads them.
- **Weekly sales:** `src/lib/weeklyDeals.ts` loads `deals.json` on app start if it is new to the
  phone and replaces each checked store's sales.
- **Family sharing (`src/sync/`):** optional, switched on in Više with Google sign-in (popup, redirect
  fallback). Dexie stays the local source; `tracker.ts` hooks report every write of the shared tables
  (all except `deals`) and give `++id` tables random ids so phones never collide. `firebase.ts` mirrors
  rows to Firestore `rows/{table~key}` (`{t, k, v, deleted, updatedAt}`, deletes stay as markers) and
  listens only for docs newer than `meals:syncSince`. First phone uploads, later ones replace their
  data. Project `jela-18840` (config in `sync/config.ts`, not secret); access rules (family Gmail
  allowlist) live only in the Firebase console, never in the repo.
- Theme "Paprika i bosiljak": dark only, paprika orange accent, basil green ticks.
  Touch targets ≥ 44 px, phone first.

## Ideas for later
- Store per item (Bingo / Mercator / Penny / pijaca) with a list filter.
- Konzum: konzum.ba did not resolve (Oct 2026), so its sales rely on Claude's web search.
- Pantry ("šta imamo kod kuće").
