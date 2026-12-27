import type { Candle, CandleSeries, Instrument, Timeframe } from '@chartlab/types';

/**
 * SIMULATED DATA for development. These prices are invented by a seeded random walk and have no
 * connection to any market. The result is always marked "simulated". Phase 3 replaces this file
 * with a provider adapter on the API.
 */

const MINUTE = 60;
const DAY = 86_400;

const STEP_SECONDS: Record<Exclude<Timeframe, '1M'>, number> = {
  '1m': MINUTE,
  '5m': 5 * MINUTE,
  '15m': 15 * MINUTE,
  '30m': 30 * MINUTE,
  '1H': 60 * MINUTE,
  '4H': 240 * MINUTE,
  '1D': DAY,
  '1W': 7 * DAY,
};

// Fixed end date, so the sample never looks like it is current. It is a Monday, as weeks start then.
const SAMPLE_END = Date.UTC(2024, 0, 1) / 1000;

// Round starting numbers, chosen only to give each symbol a plausible scale.
const BASE_PRICE: Record<string, number> = {
  EURUSD: 1.1,
  GBPUSD: 1.25,
  USDJPY: 150,
  XAUUSD: 2000,
  XAUJPY: 300_000,
  BTCUSD: 50_000,
  ETHUSD: 2500,
  NAS100: 17_000,
  US30: 38_000,
  SPX500: 5000,
  USOIL: 75,
  UKOIL: 80,
  XAGUSD: 25,
};

/** Small seeded generator (mulberry32): the same seed always gives the same candles. */
function createRandom(seedText: string): () => number {
  let seed = 0;
  for (const char of seedText) seed = (Math.imul(seed, 31) + char.charCodeAt(0)) | 0;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

/** Opening time of the candle `barsBack` candles before the end of the sample. */
function openTime(timeframe: Timeframe, barsBack: number): number {
  if (timeframe === '1M') return Date.UTC(2024, -barsBack, 1) / 1000;
  return SAMPLE_END - barsBack * STEP_SECONDS[timeframe];
}

export function simulateCandles(
  instrument: Instrument,
  timeframe: Timeframe,
  count = 300,
): CandleSeries {
  const random = createRandom(`${instrument.symbol}:${timeframe}`);
  const round = (value: number) => Number(value.toFixed(instrument.precision));
  const base = BASE_PRICE[instrument.symbol] ?? 100;
  const volatility = base * 0.003;

  const walk: Candle[] = [];
  let previousClose = base;

  for (let index = 0; index < count; index += 1) {
    const open = previousClose;
    // The pull back towards the base price keeps long samples in a sensible range.
    const drift = (base - open) * 0.02;
    const close = open + drift + (random() - 0.5) * 2 * volatility;
    const high = Math.max(open, close) + random() * volatility * 0.6;
    const low = Math.min(open, close) - random() * volatility * 0.6;

    walk.push({ time: openTime(timeframe, count - 1 - index), open, high, low, close });
    previousClose = close;
  }

  // Move the whole walk so every timeframe of a symbol ends at the same price.
  const finalPrice = base * (1 + (createRandom(instrument.symbol)() - 0.5) * 0.01);
  const shift = finalPrice - previousClose;
  const candles = walk.map(({ time, open, high, low, close }) => ({
    time,
    open: round(open + shift),
    high: round(high + shift),
    low: round(low + shift),
    close: round(close + shift),
  }));

  return { symbol: instrument.symbol, timeframe, status: 'simulated', candles };
}
