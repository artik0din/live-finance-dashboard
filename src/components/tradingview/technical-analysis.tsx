"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";

type TechnicalAnalysisProps = {
  symbol: string;
  /** "1m", "5m", "15m", "30m", "1h", "2h", "4h", "1D", "1W", "1M". */
  interval?: string;
  theme?: "light" | "dark";
  showIntervalTabs?: boolean;
  height?: number | string;
};

export function TechnicalAnalysis({
  symbol,
  interval = "1D",
  theme = "dark",
  showIntervalTabs = true,
  height = 460,
}: TechnicalAnalysisProps) {
  const config = useMemo(
    () => ({
      interval,
      width: "100%",
      isTransparent: true,
      height: "100%",
      symbol,
      showIntervalTabs,
      displayMode: "single",
      locale: "en",
      colorTheme: theme,
    }),
    [symbol, interval, theme, showIntervalTabs],
  );

  return (
    <TradingViewWidget
      scriptName="technical-analysis"
      config={config}
      height={height}
    />
  );
}
