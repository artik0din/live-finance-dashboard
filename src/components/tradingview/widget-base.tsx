"use client";

import { useEffect, useRef } from "react";

type TradingViewWidgetProps = {
  /** Last segment of the embed URL: `embed-widget-<scriptName>.js`. */
  scriptName: string;
  /** Configuration object serialized into the script tag body. */
  config: Record<string, unknown>;
  /** Wrapper height in CSS units (px or %). Defaults to 100%. */
  height?: number | string;
  /** Optional className applied to the outermost wrapper. */
  className?: string;
};

/**
 * Generic embed wrapper for TradingView's free public widgets.
 * Injects the official `embed-widget-*.js` script with a JSON config payload,
 * then cleans up on unmount or prop change so navigation doesn't leak nodes.
 */
export function TradingViewWidget({
  scriptName,
  config,
  height = "100%",
  className,
}: TradingViewWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const widgetHost = document.createElement("div");
    widgetHost.className = "tradingview-widget-container__widget";
    widgetHost.style.height = "100%";
    widgetHost.style.width = "100%";
    container.appendChild(widgetHost);

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = `https://s3.tradingview.com/external-embedding/embed-widget-${scriptName}.js`;
    script.innerHTML = JSON.stringify(config);
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [scriptName, config]);

  const resolvedHeight =
    typeof height === "number" ? `${height}px` : height;

  return (
    <div
      className={`tradingview-widget-container ${className ?? ""}`.trim()}
      ref={containerRef}
      style={{ height: resolvedHeight, width: "100%" }}
    />
  );
}
