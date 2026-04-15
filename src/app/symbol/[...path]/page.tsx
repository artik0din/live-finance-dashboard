import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/section";
import { AdvancedChart } from "@/components/tradingview/advanced-chart";
import { SymbolInfo } from "@/components/tradingview/symbol-info";
import { TechnicalAnalysis } from "@/components/tradingview/technical-analysis";
import { TopStories } from "@/components/tradingview/top-stories";
import { findAsset } from "@/lib/watchlist";
import { pathToSymbol } from "@/lib/symbol-url";

type Params = { path: string[] };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { path } = await params;
  const symbol = pathToSymbol(path);
  const asset = findAsset(symbol);
  const title = asset ? `${asset.label} — ${asset.name}` : symbol;
  return {
    title,
    description: `Live chart, technical analysis, and news for ${title}.`,
  };
}

export default async function SymbolPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { path } = await params;
  const symbol = pathToSymbol(path);
  const asset = findAsset(symbol);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <Link
            href="/markets"
            className="text-xs text-(--color-muted) hover:text-foreground"
          >
            ← All markets
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight mt-1">
            {asset ? `${asset.label} · ${asset.name}` : symbol}
          </h1>
          <p className="text-xs font-mono text-(--color-muted) mt-0.5">
            {symbol}
          </p>
        </div>
      </header>

      <Section title="Snapshot">
        <SymbolInfo symbol={symbol} />
      </Section>

      <Section title="Chart" description="Daily candles with EMA & volume">
        <AdvancedChart symbol={symbol} height={560} />
      </Section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Section
          title="Technical analysis"
          description="Multi-timeframe oscillators and moving averages summary"
        >
          <TechnicalAnalysis symbol={symbol} height={460} />
        </Section>

        <Section
          title="Related news"
          description="Headlines mentioning this symbol"
        >
          <TopStories
            feedMode="symbol"
            symbol={symbol}
            displayMode="regular"
            height={460}
          />
        </Section>
      </div>
    </div>
  );
}
