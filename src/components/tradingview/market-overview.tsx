"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";

type MarketOverviewProps = {
  theme?: "light" | "dark";
  height?: number | string;
};

const TABS = [
  {
    title: "Indices",
    symbols: [
      { s: "FOREXCOM:SPXUSD", d: "S&P 500" },
      { s: "FOREXCOM:NSXUSD", d: "Nasdaq 100" },
      { s: "FOREXCOM:DJI", d: "Dow 30" },
      { s: "INDEX:CAC40", d: "CAC 40" },
      { s: "INDEX:DEU40", d: "DAX" },
      { s: "INDEX:FTSE", d: "FTSE 100" },
      { s: "INDEX:NKY", d: "Nikkei 225" },
    ],
    originalTitle: "Indices",
  },
  {
    title: "Forex",
    symbols: [
      { s: "FX:EURUSD", d: "EUR/USD" },
      { s: "FX:GBPUSD", d: "GBP/USD" },
      { s: "FX:USDJPY", d: "USD/JPY" },
      { s: "FX:USDCHF", d: "USD/CHF" },
      { s: "FX:AUDUSD", d: "AUD/USD" },
      { s: "FX:USDCAD", d: "USD/CAD" },
    ],
    originalTitle: "Forex",
  },
  {
    title: "Commodities",
    symbols: [
      { s: "TVC:GOLD", d: "Gold" },
      { s: "TVC:SILVER", d: "Silver" },
      { s: "TVC:USOIL", d: "WTI Oil" },
      { s: "TVC:UKOIL", d: "Brent Oil" },
      { s: "TVC:NATURALGAS", d: "Natural Gas" },
    ],
    originalTitle: "Commodities",
  },
  {
    title: "Bonds",
    symbols: [
      { s: "TVC:US10Y", d: "US 10Y" },
      { s: "TVC:US02Y", d: "US 02Y" },
      { s: "TVC:DE10Y", d: "Germany 10Y" },
      { s: "TVC:GB10Y", d: "UK 10Y" },
      { s: "TVC:JP10Y", d: "Japan 10Y" },
    ],
    originalTitle: "Bonds",
  },
];

export function MarketOverview({
  theme = "dark",
  height = 480,
}: MarketOverviewProps) {
  const config = useMemo(
    () => ({
      colorTheme: theme,
      dateRange: "12M",
      showChart: true,
      locale: "en",
      largeChartUrl: "",
      isTransparent: true,
      showSymbolLogo: true,
      showFloatingTooltip: true,
      width: "100%",
      height: "100%",
      plotLineColorGrowing: "rgba(41, 98, 255, 1)",
      plotLineColorFalling: "rgba(244, 67, 54, 1)",
      gridLineColor: "rgba(120, 123, 134, 0.1)",
      scaleFontColor: "rgba(120, 123, 134, 1)",
      belowLineFillColorGrowing: "rgba(41, 98, 255, 0.12)",
      belowLineFillColorFalling: "rgba(244, 67, 54, 0.12)",
      belowLineFillColorGrowingBottom: "rgba(41, 98, 255, 0)",
      belowLineFillColorFallingBottom: "rgba(244, 67, 54, 0)",
      symbolActiveColor: "rgba(41, 98, 255, 0.12)",
      tabs: TABS,
    }),
    [theme],
  );

  return (
    <TradingViewWidget
      scriptName="market-overview"
      config={config}
      height={height}
    />
  );
}
