import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-4 px-6">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted">The page or symbol you asked for does not exist in ChartLab.</p>
      <p>
        <Link href="/" className="text-accent underline underline-offset-4">
          Go to the homepage
        </Link>
      </p>
    </main>
  );
}
