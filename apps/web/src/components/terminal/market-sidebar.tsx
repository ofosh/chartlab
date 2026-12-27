import Link from 'next/link';
import { PriceChange } from '@/components/market/price-change';
import { formatPrice, type QuoteSummary } from '@/lib/quote';

interface MarketSidebarProps {
  quotes: QuoteSummary[];
  active: QuoteSummary | undefined;
}

export function MarketSidebar({ quotes, active }: MarketSidebarProps) {
  return (
    <aside
      aria-label="Watchlist and market details"
      className="flex h-full flex-col border-t border-line lg:border-t-0 lg:border-l"
    >
      <div className="flex items-baseline justify-between border-b border-line bg-panel px-3 py-2">
        <h2 className="text-sm font-medium">Watchlist</h2>
        <span className="text-xs text-muted">Simulated, 1D change</span>
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto py-1">
        {quotes.map(({ instrument, last, changePercent }) => (
          <li key={instrument.symbol}>
            <Link
              href={`/terminal/${instrument.symbol}`}
              aria-current={instrument.symbol === active?.instrument.symbol ? 'page' : undefined}
              className="grid grid-cols-[1fr_auto_4rem] gap-2 px-3 py-2 text-sm hover:text-accent aria-[current=page]:text-accent"
            >
              <span className="font-medium">{instrument.symbol}</span>
              <span className="tabular-nums">{formatPrice(last, instrument.precision)}</span>
              <span className="text-right">
                <PriceChange value={changePercent} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {active && (
        <section className="border-t border-line p-3 text-sm">
          <h2 className="font-medium">{active.instrument.name}</h2>
          <dl className="mt-2 grid grid-cols-2 gap-y-1">
            <dt className="text-muted">Category</dt>
            <dd className="text-right">{active.instrument.category}</dd>
            <dt className="text-muted">Sample high</dt>
            <dd className="text-right tabular-nums">
              {formatPrice(active.high, active.instrument.precision)}
            </dd>
            <dt className="text-muted">Sample low</dt>
            <dd className="text-right tabular-nums">
              {formatPrice(active.low, active.instrument.precision)}
            </dd>
            <dt className="text-muted">Market feed</dt>
            <dd className="text-right">Not connected</dd>
          </dl>
        </section>
      )}
    </aside>
  );
}
