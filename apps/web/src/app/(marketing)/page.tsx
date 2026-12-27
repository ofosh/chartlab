import Link from 'next/link';
import { MARKET_CATEGORIES } from '@chartlab/types';
import { PriceChart } from '@/components/charts/price-chart';
import { DataStatusBadge } from '@/components/market/data-status-badge';
import { MarketTicker } from '@/components/market/market-ticker';
import { DEFAULT_SYMBOL, INSTRUMENTS, findInstrument } from '@/lib/instruments';
import { simulateCandles } from '@/lib/simulated-candles';

const FEATURES = [
  {
    title: 'Interactive charts',
    body: 'Candles, bars and lines across nine timeframes, from one minute to one month.',
    status: 'Preview available',
  },
  {
    title: 'Indicators and drawings',
    body: 'Ten configurable indicators, plus trendlines, channels, Fibonacci tools and notes.',
    status: 'In development',
  },
  {
    title: 'Watchlists and alerts',
    body: 'Group the symbols you follow and get told when price reaches your level.',
    status: 'In development',
  },
  {
    title: 'Journal and risk tools',
    body: 'Size a position, check risk to reward, and review how your trades performed.',
    status: 'In development',
  },
];

const PLANS = [
  {
    name: 'Free',
    body: 'Basic charts, a limited set of indicators, watchlists and saved layouts.',
  },
  { name: 'Pro', body: 'Expanded charting, more indicators, alerts and analysis tools.' },
  { name: 'Premium', body: 'Eligible advanced analytics and higher usage limits.' },
];

const FAQ = [
  {
    question: 'Are the prices on this site real?',
    answer:
      'No. Everything shown today is simulated and labelled that way. Market prices will appear only after a licensed data provider is connected, marked as real-time or delayed.',
  },
  {
    question: 'Can I place trades through ChartLab?',
    answer:
      'No. ChartLab is for charting and analysis. It does not connect to a broker account or hold money.',
  },
  {
    question: 'Will gold and forex prices match my broker?',
    answer:
      'Not exactly. Spot forex and gold have no single central price, so quotes differ slightly between providers.',
  },
  {
    question: 'Do I need to install anything?',
    answer: 'No. ChartLab runs in the browser. The terminal works best on a desktop screen.',
  },
];

const heading = 'text-2xl font-semibold tracking-tight text-balance sm:text-3xl';
const section = 'mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20';

export default function HomePage() {
  const preview = findInstrument(DEFAULT_SYMBOL)!;

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[5fr_7fr] lg:py-20">
        <div className="space-y-6">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            Beyond the Chart.
          </h1>
          <p className="max-w-md text-lg text-pretty text-muted">
            One browser workspace to chart, analyse and review forex, gold, crypto, indices and
            commodities.
          </p>
          <Link
            href={`/terminal/${DEFAULT_SYMBOL}`}
            className="inline-block rounded-control bg-accent px-5 py-3 font-medium text-navy hover:bg-ink"
          >
            Open the terminal preview
          </Link>
        </div>

        <figure className="min-w-0 overflow-hidden rounded-panel border border-line">
          <figcaption className="flex items-center justify-between gap-3 border-b border-line bg-panel px-4 py-2.5 text-sm">
            <span className="font-medium">
              {preview.symbol} <span className="font-normal text-muted">1H</span>
            </span>
            <DataStatusBadge status="simulated" />
          </figcaption>
          <div className="h-72 sm:h-96">
            <PriceChart
              series={simulateCandles(preview, '1H', 90)}
              precision={preview.precision}
              chartType="candles"
              interactive={false}
            />
          </div>
        </figure>
      </section>

      <MarketTicker />

      <section id="features" className={section}>
        <h2 className={heading}>From first look to trade review</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="grid gap-2 py-5 md:grid-cols-[1fr_2fr_9rem] md:gap-8"
            >
              <dt className="font-medium">{feature.title}</dt>
              <dd className="text-muted">{feature.body}</dd>
              <dd className="text-sm md:text-right">{feature.status}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="markets" className="border-y border-line bg-panel">
        <div className={section}>
          <h2 className={heading}>Five markets, one workspace</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Final symbols depend on the licensed data provider. Open any of these with simulated
            data.
          </p>
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {MARKET_CATEGORIES.map((category) => (
              <div key={category}>
                <h3 className="font-medium">{category}</h3>
                <ul className="mt-2">
                  {INSTRUMENTS.filter((item) => item.category === category).map((item) => (
                    <li key={item.symbol}>
                      <Link
                        href={`/terminal/${item.symbol}`}
                        className="inline-block py-1 text-accent hover:underline"
                      >
                        {item.symbol}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className={section}>
        <h2 className={heading}>Free to start, paid when you need more</h2>
        <p className="mt-3 text-muted">
          Prices are not set yet. Nothing can be bought during development.
        </p>
        <div className="mt-8 grid rounded-panel border border-line max-md:divide-y md:grid-cols-3 md:divide-x divide-line">
          {PLANS.map((plan) => (
            <div key={plan.name} className="space-y-2 p-6">
              <h3 className="text-lg font-medium">{plan.name}</h3>
              <p className="text-muted">{plan.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className={`${section} pt-0 lg:pt-0`}>
        <h2 className={heading}>Questions</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {FAQ.map((item) => (
            <details key={item.question} className="py-4">
              <summary className="cursor-pointer font-medium">{item.question}</summary>
              <p className="mt-3 max-w-2xl text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
