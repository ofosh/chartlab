import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import type { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: { default: 'ChartLab: Beyond the Chart', template: '%s | ChartLab' },
  description:
    'Charting and market analysis for forex, gold, crypto, indices and commodities traders.',
};

export const viewport: Viewport = { themeColor: '#101b2a' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
