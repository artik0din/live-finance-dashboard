/**
 * TradingView symbols use the form "EXCHANGE:TICKER" (e.g. "NASDAQ:AAPL").
 * URLs prefer "/" over ":", so we route symbols as "/symbol/EXCHANGE/TICKER".
 */
export function symbolToPath(symbol: string): string {
  return `/symbol/${symbol.split(":").map(encodeURIComponent).join("/")}`;
}

export function pathToSymbol(parts: string[]): string {
  return parts.map(decodeURIComponent).join(":");
}
