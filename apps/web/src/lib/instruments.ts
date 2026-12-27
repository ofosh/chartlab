import type { Instrument } from '@chartlab/types';

/**
 * Development catalogue. The real one will come from the API, because availability depends on
 * the licensed data provider.
 */
export const INSTRUMENTS: readonly Instrument[] = [
  { symbol: 'EURUSD', name: 'Euro / US Dollar', category: 'Forex', precision: 5 },
  { symbol: 'GBPUSD', name: 'British Pound / US Dollar', category: 'Forex', precision: 5 },
  { symbol: 'USDJPY', name: 'US Dollar / Japanese Yen', category: 'Forex', precision: 3 },
  { symbol: 'XAUUSD', name: 'Gold / US Dollar', category: 'Gold', precision: 2 },
  { symbol: 'XAUJPY', name: 'Gold / Japanese Yen', category: 'Gold', precision: 0 },
  { symbol: 'BTCUSD', name: 'Bitcoin / US Dollar', category: 'Crypto', precision: 2 },
  { symbol: 'ETHUSD', name: 'Ethereum / US Dollar', category: 'Crypto', precision: 2 },
  { symbol: 'NAS100', name: 'US Tech 100', category: 'Indices', precision: 1 },
  { symbol: 'US30', name: 'US 30', category: 'Indices', precision: 1 },
  { symbol: 'SPX500', name: 'US 500', category: 'Indices', precision: 1 },
  { symbol: 'USOIL', name: 'US Crude Oil', category: 'Commodities', precision: 2 },
  { symbol: 'UKOIL', name: 'UK Brent Oil', category: 'Commodities', precision: 2 },
  { symbol: 'XAGUSD', name: 'Silver / US Dollar', category: 'Commodities', precision: 3 },
];

export const DEFAULT_SYMBOL = 'XAUUSD';

export function findInstrument(symbol: string): Instrument | undefined {
  return INSTRUMENTS.find((instrument) => instrument.symbol === symbol.toUpperCase());
}
