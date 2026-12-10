import type { ReactNode } from 'react';

export type Status = 'pass' | 'fail' | 'not-evaluable';

export function SampleBadge({ children = 'Sample data' }: { children?: ReactNode }) {
  return <span className="badge badge-sample">{children}</span>;
}

export function SimBadge({ children = 'Simulated output' }: { children?: ReactNode }) {
  return <span className="badge badge-sim">{children}</span>;
}

const STATUS_TEXT: Record<Status, { symbol: string; label: string }> = {
  pass: { symbol: '✓', label: 'Pass' },
  fail: { symbol: '✕', label: 'Fail' },
  'not-evaluable': { symbol: '?', label: 'Cannot evaluate' },
};

export function StatusBadge({ status }: { status: Status }) {
  const { symbol, label } = STATUS_TEXT[status];
  return (
    <span className={`status status-${status}`}>
      <span aria-hidden="true">{symbol}</span> {label}
    </span>
  );
}

export function statusLabel(status: Status): string {
  return STATUS_TEXT[status].label;
}
