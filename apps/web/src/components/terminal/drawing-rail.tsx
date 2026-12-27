const TOOLS = [
  { label: 'Horizontal line', path: 'M3 12h18' },
  { label: 'Vertical line', path: 'M12 3v18' },
  { label: 'Trendline', path: 'M4 19 20 5' },
  { label: 'Ray', path: 'M5 18 20 6M20 6h-5M20 6v5' },
  { label: 'Rectangle', path: 'M4 6h16v12H4z' },
  { label: 'Fibonacci', path: 'M3 5h18M3 10h18M3 14h18M3 19h18' },
  { label: 'Channel', path: 'M3 15 17 4M7 20 21 9' },
  { label: 'Text', path: 'M5 6h14M12 6v13' },
];

/** Layout only. The tools are built in Phase 4, so the buttons are disabled until then. */
export function DrawingRail() {
  return (
    <div
      role="group"
      aria-label="Drawing tools, not available yet"
      className="flex overflow-x-auto border-b border-line bg-panel p-1 lg:flex-col lg:border-r lg:border-b-0"
    >
      {TOOLS.map(({ label, path }) => (
        <button
          key={label}
          type="button"
          disabled
          title={`${label} (not available yet)`}
          aria-label={label}
          className="grid size-10 shrink-0 cursor-not-allowed place-items-center text-muted opacity-60"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d={path} />
          </svg>
        </button>
      ))}
    </div>
  );
}
