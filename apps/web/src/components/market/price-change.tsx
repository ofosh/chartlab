import { formatPercent } from '@/lib/quote';

export function PriceChange({ value }: { value: number }) {
  return (
    <span className={`tabular-nums ${value >= 0 ? 'text-positive' : 'text-negative'}`}>
      {formatPercent(value)}
    </span>
  );
}
