import type { DataStatus, Instrument } from '@chartlab/types';
import { simulateCandles } from './simulated-candles';

export interface QuoteSummary {
  instrument: Instrument;
  status: DataStatus;
  last: number;
  changePercent: number;
  high: number;
  low: number;
}

/** Last simulated daily candle, compared with the close before it. */
export function getSampleQuote(instrument: Instrument): QuoteSummary {
  const { candles, status } = simulateCandles(instrument, '1D');
  const last = candles.at(-1)!;
  const previous = candles.at(-2)!;
  return {
    instrument,
    status,
    last: last.close,
    changePercent: ((last.close - previous.close) / previous.close) * 100,
    high: last.high,
    low: last.low,
  };
}

export function formatPrice(value: number, precision: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? '+' : '−'}${Math.abs(value).toFixed(2)}%`;
}
