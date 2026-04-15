import Link from "next/link";
import type { Metadata } from "next";
import {
  ASSET_CLASS_LABEL,
  groupedWatchlist,
  type Asset,
  type AssetClass,
} from "@/lib/watchlist";
import { symbolToPath } from "@/lib/symbol-url";

export const metadata: Metadata = {
  title: "Markets",
  description:
    "Curated watchlist of equities, indices, forex, commodities, ETFs, and bonds.",
};

const ORDER: AssetClass[] = [
  "index",
  "equity",
  "forex",
  "commodity",
  "etf",
  "bond",
];

export default function MarketsPage() {
  const grouped = groupedWatchlist();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">Markets</h1>
        <p className="text-sm text-(--color-muted) max-w-2xl">
          Curated watchlist across asset classes. Click a row to open the full
          symbol page with chart, technicals, and news.
        </p>
      </header>

      <div className="flex flex-col gap-8">
        {ORDER.filter((cls) => grouped[cls]?.length).map((cls) => (
          <AssetTable
            key={cls}
            heading={ASSET_CLASS_LABEL[cls]}
            assets={grouped[cls]}
          />
        ))}
      </div>
    </div>
  );
}

function AssetTable({
  heading,
  assets,
}: {
  heading: string;
  assets: Asset[];
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold tracking-tight">{heading}</h2>
      <div className="rounded-lg border border-(--color-border) bg-(--color-card) overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wide text-(--color-muted) border-b border-(--color-border)">
            <tr>
              <th className="px-4 py-2 font-medium">Symbol</th>
              <th className="px-4 py-2 font-medium">Name</th>
              <th className="px-4 py-2 font-medium">Region</th>
              <th className="px-4 py-2 font-medium text-right">Open chart</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr
                key={asset.symbol}
                className="border-b last:border-b-0 border-(--color-border) hover:bg-background/60 transition-colors"
              >
                <td className="px-4 py-2 font-mono text-xs">{asset.label}</td>
                <td className="px-4 py-2">{asset.name}</td>
                <td className="px-4 py-2 text-(--color-muted) text-xs">
                  {asset.country}
                </td>
                <td className="px-4 py-2 text-right">
                  <Link
                    href={symbolToPath(asset.symbol)}
                    className="text-(--color-accent) hover:underline text-xs"
                  >
                    Open →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
