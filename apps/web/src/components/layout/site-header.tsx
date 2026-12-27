import Link from 'next/link';
import { DEFAULT_SYMBOL } from '@/lib/instruments';
import { Wordmark } from './wordmark';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#markets', label: 'Markets' },
  { href: '#plans', label: 'Plans' },
  { href: '#faq', label: 'FAQ' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-navy">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-accent focus:px-3 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6">
        <Wordmark />
        <nav aria-label="Main" className="hidden gap-6 text-sm md:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-muted hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <Link
          href={`/terminal/${DEFAULT_SYMBOL}`}
          className="ml-auto rounded-control bg-accent px-4 py-2 text-sm font-medium text-navy hover:bg-ink"
        >
          Open terminal
        </Link>
      </div>
    </header>
  );
}
