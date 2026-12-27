import { redirect } from 'next/navigation';
import { DEFAULT_SYMBOL } from '@/lib/instruments';

export default function TerminalIndexPage() {
  redirect(`/terminal/${DEFAULT_SYMBOL}`);
}
