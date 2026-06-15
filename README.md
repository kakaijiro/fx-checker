# FX_CHECKER

A dark-themed currency converter and rate tracker. Check live exchange rates, compare major currencies, save favorite pairs, and log conversion history — all in one place.

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 + TypeScript |
| Build | Vite 5.4 |
| Styling | Tailwind CSS v3 |
| Routing | React Router v6 |
| Chart | Recharts (AreaChart) |
| UI Primitives | Radix UI (Dialog / ScrollArea) |
| Font | JetBrains Mono |

## Features

### HISTORY Tab
- Rate trend chart (AreaChart) for the selected currency pair
- Period selector: 1D / 1W / 1M / 3M / 1Y / 5Y
- Stats bar: OPEN / LAST / CHANGE / % CHANGE

### COMPARE Tab
- Converts 1,000 units of the base currency into 8 major currencies at once
  - Pairs: GBP / JPY / CHF / CAD / AUD / INR / CNY / BDT
- Shows change (▲/▼) vs. the previous business day
- Star button to add/remove pairs from FAVORITES

### FAVORITES Tab
- Save any currency pair (persisted in localStorage)
- Displays live rate and previous-day change for each saved pair
- Tap a pair to jump to its HISTORY chart

### LOG Tab
- Record conversions with the "LOG CONVERSION" button
- Displays flags, amounts, rate, and timestamp for each entry
- Individual delete per entry

### Converter
- Currency picker supporting 55+ currencies
- Amount input with automatic comma formatting (e.g. 1,000)
- ⇄ swap button to reverse the pair
- LIVE MARKETS ticker showing real-time rates for 7 major pairs

## Data Source

```
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies
```

- Free, CORS-enabled, 55+ currencies
- Previous business day rate is fetched automatically (skips weekends)

## Project Structure

```
src/
├── assets/
│   ├── flags/          # 31 circular flag PNGs (from Figma Design System)
│   ├── icons/          # arrow-right.svg / delete.svg
│   └── logo/           # Logo.png (from Figma Design System)
├── components/
│   ├── Header.tsx
│   ├── LivemarketsTicker.tsx
│   ├── TabNav.tsx
│   ├── Converter.tsx
│   ├── CurrencyPicker.tsx
│   ├── StatsBar.tsx
│   ├── TimePeriodSelector.tsx
│   ├── FxChart.tsx
│   ├── CompareItem.tsx
│   ├── FavoriteItem.tsx
│   └── LogItem.tsx
├── data/
│   ├── currencies.ts   # Currency list and flag URL resolution
│   └── flags.ts        # Local flag mapping via import.meta.glob
├── hooks/
│   ├── useFxRate.ts
│   ├── useFxRateWithChange.ts   # Rate + previous business day change %
│   ├── useHistoryChart.ts
│   └── useLocalStorage.ts
├── pages/
│   ├── HistoryPage.tsx
│   ├── ComparePage.tsx
│   ├── FavoritesPage.tsx
│   └── LogPage.tsx
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css           # Tailwind + JetBrains Mono + text presets
```

## Getting Started

```bash
# WSL2 recommended
cd /mnt/c/Users/<user>/path/to/Foreign-exchange-checker
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build

```bash
npm run build
npm run preview
```

## Design Tokens

Based on the Figma Design System.

| Token | Value |
|-------|-------|
| Background | `#0a0a0a` |
| Panel | `#404040` / `#525252` |
| Accent | `#cef739` (lime-500) |
| Positive | `#42eb05` |
| Negative | `#ff4141` |
| Font | JetBrains Mono |

## Live Demo
- Netlify: [Netlify Deployment](https://foreign-exchange-checker.netlify.app/history)