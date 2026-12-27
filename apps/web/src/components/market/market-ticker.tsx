import Link from 'next/link';
import { INSTRUMENTS } from '@/lib/instruments';
import { formatPrice, getSampleQuote } from '@/lib/quote';
import { DataStatusBadge } from './data-status-badge';
import { PriceChange } from './price-change';

const TICKER_SYMBOLS = ['XAUUSD', 'EURUSD', 'GBPUSD', 'BTCUSD', 'NAS100', 'USOIL'];

export function MarketTicker() {
  const quotes = INSTRUMENTS.filter(({ symbol }) => TICKER_SYMBOLS.includes(symbol)).map(
    getSampleQuote,
  );

  return (
    <section aria-label="Sample market prices" className="border-y border-line">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 sm:px-6">
        <DataStatusBadge status="simulated" />
        <ul className="flex min-w-0 gap-8 overflow-x-auto text-sm">
          {quotes.map(({ instrument, last, changePercent }) => (
            <li key={instrument.symbol}>
              <Link
                href={`/terminal/${instrument.symbol}`}
                className="flex gap-2 whitespace-nowrap hover:text-accent"
              >
                <span className="font-medium">{instrument.symbol}</span>
                <span className="tabular-nums">{formatPrice(last, instrument.precision)}</span>
                <PriceChange value={changePercent} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
