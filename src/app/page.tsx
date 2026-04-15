import Link from "next/link";
import { Section } from "@/components/section";
import { MarketOverview } from "@/components/tradingview/market-overview";
import { StockHeatmap } from "@/components/tradingview/stock-heatmap";
import { TopStories } from "@/components/tradingview/top-stories";
import { EconomicCalendar } from "@/components/tradingview/economic-calendar";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Markets dashboard
        </h1>
        <p className="text-sm text-(--color-muted) max-w-2xl">
          Live snapshot of global indices, currencies, commodities, and rates.
          Click any symbol to open the full chart with technicals and news.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Section
          title="Market overview"
          description="Indices, forex, commodities and bonds at a glance"
          className="lg:col-span-2"
          action={
            <Link
              href="/markets"
              className="text-(--color-accent) hover:underline"
            >
              View watchlist →
            </Link>
          }
        >
          <MarketOverview height={500} />
        </Section>

        <Section
          title="Top stories"
          description="Latest equity market headlines"
        >
          <TopStories market="stock" displayMode="compact" height={500} />
        </Section>
      </div>

      <Section
        title="S&P 500 heatmap"
        description="Sector performance, sized by market cap, colored by daily change"
        action={
          <Link
            href="/markets"
            className="text-(--color-accent) hover:underline"
          >
            All markets →
          </Link>
        }
      >
        <StockHeatmap dataSource="SP500" height={520} />
      </Section>

      <Section
        title="Economic calendar"
        description="Medium- and high-impact macro events"
        action={
          <Link
            href="/calendar"
            className="text-(--color-accent) hover:underline"
          >
            Full calendar →
          </Link>
        }
      >
        <EconomicCalendar height={420} />
      </Section>
    </div>
  );
}
