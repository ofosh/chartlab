import { Wordmark } from './wordmark';

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm text-muted sm:px-6 md:grid-cols-[1fr_2fr]">
        <div className="space-y-1">
          <Wordmark />
          <p>Beyond the Chart.</p>
        </div>
        <div className="max-w-2xl space-y-3">
          <p>
            ChartLab is charting and analysis software. It does not execute trades, hold customer
            funds or give investment advice.
          </p>
          <p>
            Charts are drawn with Lightweight Charts™ by{' '}
            <a
              href="https://www.tradingview.com/"
              className="text-ink underline underline-offset-4"
            >
              TradingView
            </a>
            , Copyright © 2025 TradingView, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
