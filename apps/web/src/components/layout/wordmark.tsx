import Link from 'next/link';

export function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="ChartLab home"
      className="text-lg font-semibold tracking-tight text-ink"
    >
      Chart<span className="text-accent">Lab</span>
    </Link>
  );
}
