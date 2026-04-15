"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";

type TopStoriesProps = {
  /** "all_symbols", "market", or "symbol". */
  feedMode?: "all_symbols" | "market" | "symbol";
  /** Required when feedMode is "symbol". */
  symbol?: string;
  /** Required when feedMode is "market". e.g. "stock", "forex", "crypto". */
  market?: string;
  /** "regular" or "compact". */
  displayMode?: "regular" | "compact";
  theme?: "light" | "dark";
  height?: number | string;
};

export function TopStories({
  feedMode = "market",
  symbol,
  market = "stock",
  displayMode = "regular",
  theme = "dark",
  height = 540,
}: TopStoriesProps) {
  const config = useMemo(() => {
    const base: Record<string, unknown> = {
      feedMode,
      isTransparent: true,
      displayMode,
      width: "100%",
      height: "100%",
      colorTheme: theme,
      locale: "en",
    };
    if (feedMode === "symbol" && symbol) base.symbol = symbol;
    if (feedMode === "market") base.market = market;
    return base;
  }, [feedMode, symbol, market, displayMode, theme]);

  return (
    <TradingViewWidget
      scriptName="timeline"
      config={config}
      height={height}
    />
  );
}
