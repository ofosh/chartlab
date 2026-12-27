'use client';

import { useState } from 'react';

const TABS = [
  { name: 'Indicators', message: 'No indicators yet. Indicator settings will appear here.' },
  { name: 'Alerts', message: 'No alerts yet. Price alerts for this symbol will appear here.' },
  { name: 'Journal', message: 'No journal entries yet. Your trade notes will appear here.' },
] as const;

/** Layout only: each view shows its empty state until the feature is built. */
export function AnalysisPanel() {
  const [active, setActive] = useState<(typeof TABS)[number]>(TABS[0]);

  return (
    <section aria-label="Analysis" className="border-t border-line">
      <div role="group" aria-label="Analysis view" className="flex gap-1 bg-panel px-2">
        {TABS.map((tab) => (
          <button
            key={tab.name}
            type="button"
            aria-pressed={tab === active}
            onClick={() => setActive(tab)}
            className="px-2.5 py-2 text-sm text-muted hover:text-ink aria-pressed:text-accent"
          >
            {tab.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="px-4 py-6 text-sm text-muted">
        {active.message}
      </p>
    </section>
  );
}
