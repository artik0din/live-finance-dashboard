"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";
import { WATCHLIST } from "@/lib/watchlist";

type TickerTapeProps = {
  /** Override the symbols shown in the tape. Defaults to the curated watchlist. */
  symbols?: { proName: string; title: string }[];
  /** Light or dark theme. */
  colorTheme?: "light" | "dark";
};

const DEFAULT_SYMBOLS = WATCHLIST.slice(0, 16).map((asset) => ({
  proName: asset.symbol,
  title: asset.label,
}));

export function TickerTape({
  symbols = DEFAULT_SYMBOLS,
  colorTheme = "dark",
}: TickerTapeProps) {
  const config = useMemo(
    () => ({
      symbols,
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme,
      locale: "en",
    }),
    [symbols, colorTheme],
  );

  return (
    <TradingViewWidget
      scriptName="ticker-tape"
      config={config}
      height={46}
      className="border-y border-(--color-border)"
    />
  );
}
