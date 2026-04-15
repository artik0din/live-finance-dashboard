# Live Finance Dashboard

An open-source, real-time markets dashboard for global **equities, indices, forex, commodities, ETFs, and bonds** — built with Next.js and powered by [TradingView](https://www.tradingview.com/) widgets.

The app gives a single, fast, low-friction view of the world's major financial markets — without the noise of a full broker terminal — and acts as a starting point for traders, finance students, and developers who want to embed live market data in their own products.

> **Status:** experimental personal project. Live market data is provided by TradingView's free public widgets. **Not financial advice.**

---

## Features

- **Global ticker tape** persistent across every page (mega-cap equities, major indices, FX, commodities).
- **Markets dashboard** with:
  - Multi-tab market overview (Indices · Forex · Commodities · Bonds).
  - S&P 500 sector heatmap (sized by market cap, colored by daily change).
  - Top stories news feed.
  - Compact economic calendar.
- **Markets page** — curated watchlist grouped by asset class with one-click drill-down.
- **Symbol detail page** (`/symbol/EXCHANGE/TICKER`) with:
  - Snapshot (price, day range, fundamentals).
  - Full advanced chart with EMA & volume studies, custom timeframes.
  - Multi-timeframe technical analysis summary.
  - Symbol-scoped news.
- **Economic calendar page** — macro events filtered by region and importance.
- **News page** — split equity / FX news streams.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [TradingView free public widgets](https://www.tradingview.com/widget/)

No backend, no database, no auth — all market data is rendered client-side via TradingView's hosted embed scripts.

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: header, ticker tape, footer
│   ├── page.tsx                # Home dashboard
│   ├── markets/page.tsx        # Watchlist tables grouped by asset class
│   ├── symbol/[...path]/       # Dynamic symbol detail page
│   ├── calendar/page.tsx       # Full economic calendar
│   └── news/page.tsx           # Split news feeds
├── components/
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   ├── section.tsx             # Reusable card section
│   └── tradingview/            # All TradingView widget wrappers
│       ├── widget-base.tsx     # Generic embed script loader
│       ├── ticker-tape.tsx
│       ├── advanced-chart.tsx
│       ├── symbol-info.tsx
│       ├── market-overview.tsx
│       ├── stock-heatmap.tsx
│       ├── economic-calendar.tsx
│       ├── top-stories.tsx
│       └── technical-analysis.tsx
└── lib/
    ├── watchlist.ts            # Curated multi-asset universe
    └── symbol-url.ts           # URL <-> TradingView symbol helpers
```

## Why TradingView?

This project deliberately leans on **TradingView's official embeddable widgets** for every chart, ticker, news feed, and macro calendar. There are three reasons:

1. **Quality of market data.** TradingView aggregates price feeds across major exchanges (NASDAQ, NYSE, Euronext, Xetra, LSE, TSE, FX, commodity venues) with industry-standard latency. Re-implementing this would require licensing data from each venue separately — out of scope and unnecessary for an open dashboard.
2. **User-trusted UX.** Traders already know TradingView's chart conventions, drawing tools, and timeframe selectors. Using their widgets removes a learning curve and lets contributors focus on layout, asset coverage, and information architecture rather than re-building a charting library.
3. **Sustainable for an OSS project.** TradingView's free widgets are designed to be embedded on third-party sites. They handle their own data licensing, attribution, and responsiveness, so the dashboard stays a thin, maintainable layer of composition.

Every widget in `src/components/tradingview/` is a thin wrapper around the official `embed-widget-*.js` scripts published at `s3.tradingview.com/external-embedding/`. Attribution is preserved in the site footer.

## Running locally

```bash
git clone https://github.com/artik0din/live-finance-dashboard.git
cd live-finance-dashboard
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Production build

```bash
npm run build
npm start
```

## Roadmap

- [ ] User-editable watchlists persisted in `localStorage`
- [ ] Dark / light theme toggle (currently follows OS preference)
- [ ] Per-region dashboards (US / EU / APAC)
- [ ] Sector deep-dive pages
- [ ] Optional server-side cache layer for static metadata

## Contributing

Issues and PRs are welcome. The project intentionally stays small and focused on **composition of TradingView widgets** + clean information architecture — please open an issue before adding new dependencies.

## License

[MIT](./LICENSE) — © 2026 artik0din.

## Disclaimer

This dashboard is an **open-source visualization layer** built on top of public TradingView widgets. It is provided "as is", for educational and informational purposes only, and **does not constitute financial advice, an offer, or a solicitation to buy or sell any security**. All trademarks are the property of their respective owners.
