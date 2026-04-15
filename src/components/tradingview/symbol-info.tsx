"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";

type SymbolInfoProps = {
  symbol: string;
  theme?: "light" | "dark";
};

export function SymbolInfo({ symbol, theme = "dark" }: SymbolInfoProps) {
  const config = useMemo(
    () => ({
      symbol,
      colorTheme: theme,
      isTransparent: true,
      locale: "en",
      width: "100%",
    }),
    [symbol, theme],
  );

  return (
    <TradingViewWidget scriptName="symbol-info" config={config} height={170} />
  );
}
