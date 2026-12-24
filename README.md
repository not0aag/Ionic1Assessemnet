# Canada COVID Insight

A showcase Ionic Angular dashboard for exploring historical COVID-19 surveillance data for Canada, the provinces and territories, and Ontario. The app started as a two-tab assignment tracker and is now a mobile-first, themeable insight tool with charts, search, notes, and persisted preferences.

## Features

- **Overview** of Canada totals, 7-day averages, 12-week sparklines, and a weekly trend chart
- **Province and territory** list/grid with search, sort, favourites, and a detail page with charts
- **Ontario** Cases / Hospital / Vaccines segments, including real case, resolved, death, ICU, and ventilator figures
- **Vaccination records** with month search, date-range filters, virtual scroll, and deep-linkable `/vaccine/:date` pages
- **Notes** stored on device for provinces and vaccine records
- **System / Light / Dark** theme persisted across reloads
- Accessible labels, large touch targets, skeleton/error/empty states, and reduced-motion support
- Legacy routes `/tabs/tab1`, `/tabs/tab2`, and `/detail` redirect to the new information architecture

## Screenshots

Capture these after `npm start`:

- Overview KPIs and Canada trend
- Province list and a province detail chart
- Ontario cases, hospital, and vaccine segments
- Dark theme on Insights

## Architecture

```
src/app/
  core/           models, mappers, query utils, data/preferences/notes/theme services
  components/     Canada key updates, Ontario case status, vaccination summary
  shared/         KPI tiles, charts, sparklines, state panels, notes editor
  pages/          overview, provinces, province detail, Ontario, vaccine detail, settings, notes
  tabs/           four-tab shell
```

Data flow:

1. Pages subscribe to `DataService` load-state streams. Datasets load on first use and are cached with `shareReplay`.
2. Raw JSON is normalized by pure mappers. Canada numeric strings and `"-"` values become `number | null`. Ontario CKAN rows are mapped through a field-index built from `fields`, so column order is not hard-coded.
3. `PreferencesService` wraps Capacitor Preferences with a `localStorage` fallback. Theme, favourites, chart range, province view/sort, last tab, and notes persist locally.

## Datasets

Bundled extracts live in `src/assets/data/`:

| File | Source | Coverage |
| --- | --- | --- |
| `canada-data.json` | Public Health Agency of Canada weekly summary | 2020-02-08 → 2024-09-21, 15 regions |
| `ontario-cases.json` | Ontario Data Catalogue case/hospital extract | 2020-02-06 → 2023-04-04 |
| `ontario-vaccine.json` | Ontario daily vaccination report | 2021-01-01 → 2024-11-21 |

Attribution:

- PHAC: https://health-infobase.canada.ca/covid-19/
- Ontario: https://covid-19.ontario.ca and the Ontario Data Catalogue

Canada case counts stop being reported after 2024-05-25 in this extract, while deaths continue. The UI shows the last reported case date rather than treating missing values as zero. Ontario death counts switch to `Deaths_New_Methodology` when the original `Deaths` field is empty. Unreported values stay `null` and render as an em dash.

## Setup

```bash
npm ci
npm start
```

Then open `http://localhost:4200`. Ionic CLI users can also run `ionic serve`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Dev server |
| `npm run build` | Production build to `www/` |
| `npm run lint` | ESLint for TypeScript and templates |
| `npm run typecheck` | Strict app and spec typecheck |
| `npm test` | Karma/Jasmine in Chrome |
| `npm run test:ci` | Headless Chrome with coverage |

## Theming

Design tokens live in `src/theme/variables.scss`. Dark mode uses Ionic's `ion-palette-dark` class plus a `.dark` body class. Insights offers System, Light, and Dark; System follows `prefers-color-scheme`.

## Capacitor

The web build is the primary target. Native shells can be added with Capacitor 7:

```bash
npm run build
npx cap add ios
npx cap add android
npx cap sync
```

`@capacitor/preferences` and `@capacitor/haptics` enhance persistence and tab feedback on device. The web app falls back to `localStorage` and skips haptics.

## Testing notes

Unit tests cover mappers, active-case math, date-range filtering, province search/sort, vaccine filters, data loaders (including error paths), preferences, notes CRUD, KPI formatting, Ontario case labels, and the theme class toggle.

## Changelog

- Fixed Ontario status cards so they show case, resolved, death, active, hospital, ICU, and ventilator figures from `ontario-cases.json`
- Added a correctly labeled vaccination summary
- Replaced unused outbreak interfaces and duplicate Canada types with strict models and mappers
- Expanded navigation to Overview, Provinces, Ontario, and Insights
- Added charts, time ranges, virtualized vaccine history, notes, favourites, and persisted theme
- Added unit/component tests, GitHub Actions CI, and this README
