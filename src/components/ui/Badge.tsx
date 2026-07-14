import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';

const toneMap: Record<Tone, string> = {
  neutral: 'bg-surface-sunken text-ink-secondary',
  brand: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
  success: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
  warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  danger: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  info: 'bg-accent-500/10 text-accent-600 dark:text-accent-400',
};

const dotMap: Record<Tone, string> = {
  neutral: 'bg-ink-muted',
  brand: 'bg-brand-500',
  success: 'bg-brand-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  info: 'bg-accent-500',
};

export function Badge({ tone = 'neutral', dot, children, className }: { tone?: Tone; dot?: boolean; children: ReactNode; className?: string }) {
  return (
    <span className={cn('chip', toneMap[tone], className)}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotMap[tone])} />}
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, Tone> = {
    Active: 'success', Paid: 'success', Done: 'success', 'In Stock': 'success',
    Pending: 'warning', 'Low Stock': 'warning', Review: 'warning', Invited: 'info', Draft: 'neutral',
    Suspended: 'danger', Refunded: 'danger', Failed: 'danger', Overdue: 'danger', 'Out of Stock': 'danger',
    'In Progress': 'info', Backlog: 'neutral',
  };
  const tone = map[status] || 'neutral';
  return <Badge tone={tone} dot>{status}</Badge>;
}
