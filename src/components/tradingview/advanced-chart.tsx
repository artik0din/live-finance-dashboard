"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";

type AdvancedChartProps = {
  symbol: string;
  /** Chart timeframe interval (e.g. "60", "240", "D", "W"). */
  interval?: string;
  /** Light or dark theme. */
  theme?: "light" | "dark";
  /** Chart style: 1 = candles, 3 = line, 8 = heikin ashi, 9 = bars, etc. */
  style?: number;
  height?: number | string;
  studies?: string[];
};

export function AdvancedChart({
  symbol,
  interval = "D",
  theme = "dark",
  style = 1,
  height = 520,
  studies = ["STD;EMA", "STD;Volume"],
}: AdvancedChartProps) {
  const config = useMemo(
    () => ({
      autosize: true,
      symbol,
      interval,
      timezone: "Etc/UTC",
      theme,
      style: String(style),
      locale: "en",
      enable_publishing: false,
      withdateranges: true,
      hide_side_toolbar: false,
      allow_symbol_change: true,
      details: true,
      hotlist: false,
      calendar: false,
      studies,
      support_host: "https://www.tradingview.com",
    }),
    [symbol, interval, theme, style, studies],
  );

  return (
    <TradingViewWidget
      scriptName="advanced-chart"
      config={config}
      height={height}
    />
  );
}
