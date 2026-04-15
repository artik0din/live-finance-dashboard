export type AssetClass =
  | "equity"
  | "index"
  | "forex"
  | "commodity"
  | "etf"
  | "bond";

export type Asset = {
  /** TradingView fully-qualified symbol, e.g. "NASDAQ:AAPL". */
  symbol: string;
  /** Short label shown in the UI. */
  label: string;
  /** Friendly long name. */
  name: string;
  /** Asset class for grouping and filtering. */
  assetClass: AssetClass;
  /** ISO country code (or "GLOBAL" for cross-market instruments). */
  country: string;
};

export const WATCHLIST: Asset[] = [
  // Mega-cap US equities
  {
    symbol: "NASDAQ:AAPL",
    label: "AAPL",
    name: "Apple Inc.",
    assetClass: "equity",
    country: "US",
  },
  {
    symbol: "NASDAQ:MSFT",
    label: "MSFT",
    name: "Microsoft Corporation",
    assetClass: "equity",
    country: "US",
  },
  {
    symbol: "NASDAQ:NVDA",
    label: "NVDA",
    name: "NVIDIA Corporation",
    assetClass: "equity",
    country: "US",
  },
  {
    symbol: "NASDAQ:GOOGL",
    label: "GOOGL",
    name: "Alphabet Inc.",
    assetClass: "equity",
    country: "US",
  },
  {
    symbol: "NASDAQ:AMZN",
    label: "AMZN",
    name: "Amazon.com, Inc.",
    assetClass: "equity",
    country: "US",
  },
  {
    symbol: "NASDAQ:TSLA",
    label: "TSLA",
    name: "Tesla, Inc.",
    assetClass: "equity",
    country: "US",
  },
  {
    symbol: "NYSE:JPM",
    label: "JPM",
    name: "JPMorgan Chase & Co.",
    assetClass: "equity",
    country: "US",
  },
  // European blue chips
  {
    symbol: "EURONEXT:MC",
    label: "MC",
    name: "LVMH Moët Hennessy Louis Vuitton",
    assetClass: "equity",
    country: "FR",
  },
  {
    symbol: "EURONEXT:OR",
    label: "OR",
    name: "L'Oréal S.A.",
    assetClass: "equity",
    country: "FR",
  },
  {
    symbol: "XETR:SAP",
    label: "SAP",
    name: "SAP SE",
    assetClass: "equity",
    country: "DE",
  },
  // Major indices
  {
    symbol: "FOREXCOM:SPXUSD",
    label: "S&P 500",
    name: "S&P 500 Index",
    assetClass: "index",
    country: "US",
  },
  {
    symbol: "FOREXCOM:NSXUSD",
    label: "Nasdaq 100",
    name: "Nasdaq 100 Index",
    assetClass: "index",
    country: "US",
  },
  {
    symbol: "FOREXCOM:DJI",
    label: "Dow 30",
    name: "Dow Jones Industrial Average",
    assetClass: "index",
    country: "US",
  },
  {
    symbol: "INDEX:CAC40",
    label: "CAC 40",
    name: "CAC 40 Index",
    assetClass: "index",
    country: "FR",
  },
  {
    symbol: "INDEX:DEU40",
    label: "DAX",
    name: "DAX 40 Index",
    assetClass: "index",
    country: "DE",
  },
  {
    symbol: "INDEX:FTSE",
    label: "FTSE 100",
    name: "FTSE 100 Index",
    assetClass: "index",
    country: "GB",
  },
  {
    symbol: "INDEX:NKY",
    label: "Nikkei 225",
    name: "Nikkei 225 Index",
    assetClass: "index",
    country: "JP",
  },
  // Forex majors
  {
    symbol: "FX:EURUSD",
    label: "EUR/USD",
    name: "Euro / US Dollar",
    assetClass: "forex",
    country: "GLOBAL",
  },
  {
    symbol: "FX:GBPUSD",
    label: "GBP/USD",
    name: "British Pound / US Dollar",
    assetClass: "forex",
    country: "GLOBAL",
  },
  {
    symbol: "FX:USDJPY",
    label: "USD/JPY",
    name: "US Dollar / Japanese Yen",
    assetClass: "forex",
    country: "GLOBAL",
  },
  // Commodities
  {
    symbol: "TVC:GOLD",
    label: "Gold",
    name: "Gold Spot",
    assetClass: "commodity",
    country: "GLOBAL",
  },
  {
    symbol: "TVC:SILVER",
    label: "Silver",
    name: "Silver Spot",
    assetClass: "commodity",
    country: "GLOBAL",
  },
  {
    symbol: "TVC:USOIL",
    label: "WTI Oil",
    name: "WTI Crude Oil",
    assetClass: "commodity",
    country: "GLOBAL",
  },
  {
    symbol: "TVC:UKOIL",
    label: "Brent Oil",
    name: "Brent Crude Oil",
    assetClass: "commodity",
    country: "GLOBAL",
  },
  // Treasury yields & ETFs
  {
    symbol: "TVC:US10Y",
    label: "US 10Y",
    name: "US 10-Year Treasury Yield",
    assetClass: "bond",
    country: "US",
  },
  {
    symbol: "AMEX:SPY",
    label: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    assetClass: "etf",
    country: "US",
  },
  {
    symbol: "NASDAQ:QQQ",
    label: "QQQ",
    name: "Invesco QQQ Trust",
    assetClass: "etf",
    country: "US",
  },
];

export const ASSET_CLASS_LABEL: Record<AssetClass, string> = {
  equity: "Equities",
  index: "Indices",
  forex: "Forex",
  commodity: "Commodities",
  etf: "ETFs",
  bond: "Bonds",
};

export function findAsset(symbol: string): Asset | undefined {
  return WATCHLIST.find(
    (a) => a.symbol === symbol || a.label.toLowerCase() === symbol.toLowerCase(),
  );
}

export function groupedWatchlist(): Record<AssetClass, Asset[]> {
  return WATCHLIST.reduce(
    (acc, asset) => {
      acc[asset.assetClass] ??= [];
      acc[asset.assetClass].push(asset);
      return acc;
    },
    {} as Record<AssetClass, Asset[]>,
  );
}
