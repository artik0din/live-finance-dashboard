import type { Metadata } from "next";
import { Section } from "@/components/section";
import { TopStories } from "@/components/tradingview/top-stories";

export const metadata: Metadata = {
  title: "News",
  description: "Latest market headlines across equities, forex, and indices.",
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">News</h1>
        <p className="text-sm text-(--color-muted) max-w-2xl">
          Aggregated headlines across global equity markets, currencies, and
          indices.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Section title="Stock market" description="Equity-focused headlines">
          <TopStories market="stock" height={620} />
        </Section>
        <Section title="Forex" description="FX-focused headlines">
          <TopStories market="forex" height={620} />
        </Section>
      </div>
    </div>
  );
}
