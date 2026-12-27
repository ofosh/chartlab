import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TerminalShell } from '@/components/terminal/terminal-shell';
import { INSTRUMENTS, findInstrument } from '@/lib/instruments';
import { getSampleQuote } from '@/lib/quote';

interface TerminalPageProps {
  params: Promise<{ symbol: string }>;
}

export async function generateMetadata({ params }: TerminalPageProps): Promise<Metadata> {
  const instrument = findInstrument((await params).symbol);
  return { title: instrument ? `${instrument.symbol} terminal` : 'Symbol not found' };
}

export default async function TerminalPage({ params }: TerminalPageProps) {
  const instrument = findInstrument((await params).symbol);
  if (!instrument) notFound();

  return <TerminalShell instrument={instrument} quotes={INSTRUMENTS.map(getSampleQuote)} />;
}
