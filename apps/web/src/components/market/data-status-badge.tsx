import type { DataStatus } from '@chartlab/types';

const LABEL: Record<DataStatus, string> = {
  'real-time': 'Real-time',
  delayed: 'Delayed',
  simulated: 'Simulated data',
};

/** Place this beside every price or chart. */
export function DataStatusBadge({ status }: { status: DataStatus }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-control border border-muted px-2 py-0.5 text-xs font-medium whitespace-nowrap text-ink">
      {LABEL[status]}
    </span>
  );
}
