'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { INSTRUMENTS, findInstrument } from '@/lib/instruments';

export function SymbolSearch({ current }: { current: string }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [notFound, setNotFound] = useState(false);

  function openSymbol(event: FormEvent) {
    event.preventDefault();
    const match = findInstrument(query.trim());
    setNotFound(!match);
    if (!match) return;
    setQuery('');
    router.push(`/terminal/${match.symbol}`);
  }

  return (
    <form onSubmit={openSymbol} role="search" className="flex items-center gap-2">
      <input
        type="search"
        list="symbols"
        required
        aria-label="Symbol"
        aria-invalid={notFound}
        aria-describedby="symbol-error"
        placeholder={current}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setNotFound(false);
        }}
        className="w-32 rounded-control border border-line bg-navy px-2.5 py-1.5 text-sm uppercase placeholder:text-muted"
      />
      <datalist id="symbols">
        {INSTRUMENTS.map(({ symbol, name }) => (
          <option key={symbol} value={symbol}>
            {name}
          </option>
        ))}
      </datalist>
      <button type="submit" className="rounded-control px-2 py-1.5 text-sm text-accent">
        Open
      </button>
      <span id="symbol-error" role="status" className="text-sm">
        {notFound && 'No such symbol'}
      </span>
    </form>
  );
}
