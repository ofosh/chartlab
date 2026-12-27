import { TIMEFRAMES } from '@chartlab/types';
import { describe, expect, it } from 'vitest';
import { INSTRUMENTS } from './instruments';
import { simulateCandles } from './simulated-candles';

const cases = INSTRUMENTS.flatMap((instrument) =>
  TIMEFRAMES.map((timeframe) => ({ instrument, timeframe, label: instrument.symbol })),
);

describe('simulateCandles', () => {
  it.each(cases)('gives valid, ordered candles for $label $timeframe', (testCase) => {
    const { candles, status } = simulateCandles(testCase.instrument, testCase.timeframe);
    expect(status).toBe('simulated');
    expect(candles).toHaveLength(300);

    candles.forEach((candle, index) => {
      expect(candle.high).toBeGreaterThanOrEqual(Math.max(candle.open, candle.close));
      expect(candle.low).toBeLessThanOrEqual(Math.min(candle.open, candle.close));
      expect(candle.low).toBeGreaterThan(0);
      const previous = candles[index - 1];
      if (previous) expect(candle.time).toBeGreaterThan(previous.time);
    });
  });

  it('is repeatable, so server and browser render the same values', () => {
    const [instrument] = INSTRUMENTS;
    expect(simulateCandles(instrument!, '1H')).toEqual(simulateCandles(instrument!, '1H'));
  });

  it('ends at the same price on every timeframe', () => {
    for (const instrument of INSTRUMENTS) {
      const closes = TIMEFRAMES.map((tf) => simulateCandles(instrument, tf).candles.at(-1)!.close);
      expect(new Set(closes).size).toBe(1);
    }
  });

  it('opens monthly candles on the first day of each month in UTC', () => {
    const { candles } = simulateCandles(INSTRUMENTS[0]!, '1M', 14);
    expect(candles.every((candle) => new Date(candle.time * 1000).getUTCDate() === 1)).toBe(true);
    expect(new Date(candles[0]!.time * 1000).toISOString()).toBe('2022-12-01T00:00:00.000Z');
  });
});
