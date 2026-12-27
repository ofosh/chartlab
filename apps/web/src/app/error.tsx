'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-3xl font-semibold">This page could not load</h1>
      <p className="text-muted">Try again. If it keeps failing, reload the browser tab.</p>
      <button
        type="button"
        onClick={reset}
        className="rounded-control bg-accent px-4 py-2 font-medium text-navy"
      >
        Try again
      </button>
    </main>
  );
}
