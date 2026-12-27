'use client';

import { TIMEFRAMES, type Instrument, type Timeframe } from '@chartlab/types';
import { useMemo, useState } from 'react';
import { PriceChart, type ChartType } from '@/components/charts/price-chart';
import { Wordmark } from '@/components/layout/wordmark';
import { DataStatusBadge } from '@/components/market/data-status-badge';
import type { QuoteSummary } from '@/lib/quote';
import { simulateCandles } from '@/lib/simulated-candles';
import { AnalysisPanel } from './analysis-panel';
import { DrawingRail } from './drawing-rail';
import { MarketSidebar } from './market-sidebar';
import { SymbolSearch } from './symbol-search';

const CHART_TYPES: { value: ChartType; label: string }[] = [
  { value: 'candles', label: 'Candles' },
  { value: 'bars', label: 'Bars' },
  { value: 'line', label: 'Line' },
];

const control =
  'rounded-control px-2.5 py-1.5 text-sm text-muted hover:text-ink aria-pressed:bg-navy aria-pressed:text-accent aria-expanded:text-ink';

interface TerminalShellProps {
  instrument: Instrument;
  quotes: QuoteSummary[];
}

export function TerminalShell({ instrument, quotes }: TerminalShellProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('1H');
  const [chartType, setChartType] = useState<ChartType>('candles');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);

  const series = useMemo(() => simulateCandles(instrument, timeframe), [instrument, timeframe]);
  const quote = quotes.find((item) => item.instrument.symbol === instrument.symbol);

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-panel px-3 py-2">
        <Wordmark />
        <SymbolSearch current={instrument.symbol} />

        <div role="group" aria-label="Timeframe" className="flex max-w-full overflow-x-auto">
          {TIMEFRAMES.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === timeframe}
              onClick={() => setTimeframe(value)}
              className={control}
            >
              {value}
            </button>
          ))}
        </div>

        <div role="group" aria-label="Chart type" className="flex">
          {CHART_TYPES.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === chartType}
              onClick={() => setChartType(value)}
              className={control}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex lg:ml-auto">
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="analysis-panel"
            onClick={() => setPanelOpen((open) => !open)}
            className={control}
          >
            {panelOpen ? 'Hide analysis' : 'Show analysis'}
          </button>
          <button
            type="button"
            aria-expanded={sidebarOpen}
            aria-controls="market-sidebar"
            onClick={() => setSidebarOpen((open) => !open)}
            className={control}
          >
            {sidebarOpen ? 'Hide watchlist' : 'Show watchlist'}
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <DrawingRail />

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-3 py-2">
            <h1 className="font-medium">{instrument.symbol}</h1>
            <p className="text-sm text-muted">
              {instrument.name}, {timeframe}
            </p>
            <DataStatusBadge status={series.status} />
          </div>
          <div className="h-[60dvh] min-h-64 lg:h-auto lg:flex-1">
            <PriceChart series={series} precision={instrument.precision} chartType={chartType} />
          </div>
          <div id="analysis-panel" hidden={!panelOpen}>
            <AnalysisPanel />
          </div>
        </main>

        <div id="market-sidebar" hidden={!sidebarOpen} className="lg:w-72 lg:shrink-0">
          <MarketSidebar quotes={quotes} active={quote} />
        </div>
      </div>
    </div>
  );
}
