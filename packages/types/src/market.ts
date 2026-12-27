export const MARKET_CATEGORIES = ['Forex', 'Gold', 'Crypto', 'Indices', 'Commodities'] as const;
export type MarketCategory = (typeof MARKET_CATEGORIES)[number];

export const TIMEFRAMES = ['1m', '5m', '15m', '30m', '1H', '4H', '1D', '1W', '1M'] as const;
export type Timeframe = (typeof TIMEFRAMES)[number];

/** Every price shown in ChartLab must carry one of these. */
export type DataStatus = 'real-time' | 'delayed' | 'simulated';

export interface Instrument {
  symbol: string;
  name: string;
  category: MarketCategory;
  /** Decimal places shown for prices */
  precision: number;
}

export interface Candle {
  /** Opening time of the candle, UTC, in Unix seconds */
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

/** Candles always travel with their status, so they cannot be shown unlabelled by accident. */
export interface CandleSeries {
  symbol: string;
  timeframe: Timeframe;
  status: DataStatus;
  candles: Candle[];
}
