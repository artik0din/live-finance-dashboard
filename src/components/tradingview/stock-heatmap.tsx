"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";

type StockHeatmapProps = {
  theme?: "light" | "dark";
  /** TradingView screener slug, e.g. "SP500", "NASDAQ100", "France". */
  dataSource?: string;
  height?: number | string;
};

export function StockHeatmap({
  theme = "dark",
  dataSource = "SP500",
  height = 500,
}: StockHeatmapProps) {
  const config = useMemo(
    () => ({
      exchanges: [],
      dataSource,
      grouping: "sector",
      blockSize: "market_cap_basic",
      blockColor: "change",
      locale: "en",
      symbolUrl: "",
      colorTheme: theme,
      hasTopBar: true,
      isDataSetEnabled: true,
      isZoomEnabled: true,
      hasSymbolTooltip: true,
      isMonoSize: false,
      width: "100%",
      height: "100%",
    }),
    [theme, dataSource],
  );

  return (
    <TradingViewWidget
      scriptName="stock-heatmap"
      config={config}
      height={height}
    />
  );
}
