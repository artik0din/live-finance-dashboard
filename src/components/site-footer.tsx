export function SiteFooter() {
  return (
    <footer className="border-t border-(--color-border) text-xs text-(--color-muted)">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          Live Finance Dashboard — open-source markets viewer. Not financial
          advice.
        </p>
        <p>
          Charts &amp; market data by{" "}
          <a
            href="https://www.tradingview.com/"
            target="_blank"
            rel="noreferrer noopener"
            className="underline hover:text-foreground"
          >
            TradingView
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
