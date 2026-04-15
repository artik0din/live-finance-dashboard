"use client";

import { useMemo } from "react";
import { TradingViewWidget } from "./widget-base";

type EconomicCalendarProps = {
  theme?: "light" | "dark";
  /** Filter ISO country codes (lowercase) shown in the calendar. */
  countryFilter?: string;
  /** Show only High importance events. */
  importanceFilter?: "-1,0,1" | "0,1" | "1";
  height?: number | string;
};

export function EconomicCalendar({
  theme = "dark",
  countryFilter = "us,eu,fr,de,gb,jp,cn",
  importanceFilter = "0,1",
  height = 540,
}: EconomicCalendarProps) {
  const config = useMemo(
    () => ({
      colorTheme: theme,
      isTransparent: true,
      width: "100%",
      height: "100%",
      locale: "en",
      importanceFilter,
      countryFilter,
    }),
    [theme, countryFilter, importanceFilter],
  );

  return (
    <TradingViewWidget
      scriptName="events"
      config={config}
      height={height}
    />
  );
}
