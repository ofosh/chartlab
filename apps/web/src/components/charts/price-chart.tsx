'use client';

import type { CandleSeries } from '@chartlab/types';
import {
  BarSeries,
  CandlestickSeries,
  ColorType,
  LineSeries,
  createChart,
  type UTCTimestamp,
} from 'lightweight-charts';
import { useEffect, useRef } from 'react';

export type ChartType = 'candles' | 'bars' | 'line';

interface PriceChartProps {
  series: CandleSeries;
  precision: number;
  chartType: ChartType;
  /** Set to false inside scrolling pages, so the chart does not capture the wheel or touch. */
  interactive?: boolean;
}

/** The canvas needs real colour values, so read the design tokens from CSS. */
function readToken(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
}

export function PriceChart({ series, precision, chartType, interactive = true }: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const positive = readToken('positive');
    const negative = readToken('negative');
    const line = readToken('line');

    const chart = createChart(container, {
      autoSize: true,
      handleScroll: interactive,
      handleScale: interactive,
      layout: {
        background: { type: ColorType.Solid, color: readToken('navy') },
        textColor: readToken('muted'),
        fontFamily: getComputedStyle(document.body).fontFamily,
        // Required by the Lightweight Charts licence notice. Do not remove.
        attributionLogo: true,
      },
      grid: { vertLines: { color: line }, horzLines: { color: line } },
      rightPriceScale: { borderColor: line },
      timeScale: {
        borderColor: line,
        timeVisible: !['1D', '1W', '1M'].includes(series.timeframe),
        secondsVisible: false,
        rightOffset: 4,
      },
    });

    const priceFormat = { type: 'price' as const, precision, minMove: 1 / 10 ** precision };
    const candles = series.candles.map((candle) => ({
      ...candle,
      time: candle.time as UTCTimestamp,
    }));

    if (chartType === 'line') {
      chart
        .addSeries(LineSeries, { color: readToken('accent'), lineWidth: 2, priceFormat })
        .setData(candles.map(({ time, close }) => ({ time, value: close })));
    } else if (chartType === 'bars') {
      chart
        .addSeries(BarSeries, { upColor: positive, downColor: negative, priceFormat })
        .setData(candles);
    } else {
      chart
        .addSeries(CandlestickSeries, {
          upColor: positive,
          downColor: negative,
          wickUpColor: positive,
          wickDownColor: negative,
          borderVisible: false,
          priceFormat,
        })
        .setData(candles);
    }

    if (!interactive) chart.timeScale().fitContent();

    return () => chart.remove();
  }, [series, precision, chartType, interactive]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`${series.symbol} ${series.timeframe} price chart, ${series.status} data`}
      className="size-full"
    />
  );
}
