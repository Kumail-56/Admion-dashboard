import type { ReactNode } from 'react';

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-14 h-14 rounded-2xl bg-surface-sunken flex items-center justify-center text-ink-muted mb-4">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-ink-primary font-display">{title}</h3>
      {description && <p className="text-sm text-ink-tertiary mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', description, onRetry }: { title?: string; description?: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500 mb-4">
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
      </div>
      <h3 className="text-base font-semibold text-ink-primary font-display">{title}</h3>
      {description && <p className="text-sm text-ink-tertiary mt-1 max-w-sm">{description}</p>}
      {onRetry && <button className="btn-primary mt-5" onClick={onRetry}>Try again</button>}
    </div>
  );
}
