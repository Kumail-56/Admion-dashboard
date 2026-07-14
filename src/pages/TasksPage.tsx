import { useState } from 'react';
import { Plus, Check, Clock, AlertCircle, Calendar } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { useToast } from '../contexts/ToastContext';
import { PageTransition } from '../components/PageTransition';
import { tasks as seed, type Task } from '../lib/data';
import { cn, formatDate } from '../lib/utils';

const priorityColors: Record<Task['priority'], string> = {
  Low: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  Medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  High: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  Urgent: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};
const statusOrder: Task['status'][] = ['Backlog', 'In Progress', 'Review', 'Done'];

export default function TasksPage() {
  const toast = useToast();
  const [tasks, setTasks] = useState<Task[]>(seed);
  const [view, setView] = useState<'board' | 'list'>('board');

  const toggleStatus = (id: string) => {
    setTasks((prev) => prev.map((t) => {
      if (t.id !== id) return t;
      const next = t.status === 'Done' ? 'In Progress' : 'Done';
      return { ...t, status: next, progress: next === 'Done' ? 100 : 60 };
    }));
    toast({ type: 'success', title: 'Task updated' });
  };

  const stats = [
    { label: 'Total', value: tasks.length, icon: <Calendar className="w-4 h-4" />, tone: 'text-ink-primary' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'Done').length, icon: <Check className="w-4 h-4" />, tone: 'text-brand-500' },
    { label: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length, icon: <Clock className="w-4 h-4" />, tone: 'text-accent-500' },
    { label: 'Urgent', value: tasks.filter(t => t.priority === 'Urgent').length, icon: <AlertCircle className="w-4 h-4" />, tone: 'text-rose-500' },
  ];

  return (
    <PageTransition>
      <PageHeader
        title="Tasks"
        description="Track progress and manage your team's workload."
        breadcrumb={[{ label: 'App' }, { label: 'Tasks' }]}
        actions={
          <>
            <div className="flex items-center gap-1 bg-surface-sunken rounded-lg p-1">
              <button onClick={() => setView('board')} className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition', view === 'board' ? 'bg-surface-raised text-ink-primary shadow-soft' : 'text-ink-tertiary')}>Board</button>
              <button onClick={() => setView('list')} className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition', view === 'list' ? 'bg-surface-raised text-ink-primary shadow-soft' : 'text-ink-tertiary')}>List</button>
            </div>
            <Button icon={<Plus className="w-4 h-4" />} onClick={() => toast({ type: 'info', title: 'New task', message: 'Task form would open here.' })}>New Task</Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-surface-sunken flex items-center justify-center text-ink-tertiary">{s.icon}</div>
            <div><p className="text-xs text-ink-muted">{s.label}</p><p className={cn('text-xl font-bold font-display', s.tone)}>{s.value}</p></div>
          </div>
        ))}
      </div>

      {view === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {statusOrder.map((status) => {
            const colTasks = tasks.filter((t) => t.status === status);
            return (
              <div key={status} className="flex flex-col gap-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm font-semibold text-ink-secondary">{status}</h3>
                  <span className="text-xs font-medium text-ink-muted bg-surface-sunken rounded-full px-2 py-0.5">{colTasks.length}</span>
                </div>
                <div className="space-y-3">
                  {colTasks.map((t) => (
                    <div key={t.id} className="card p-4 hover:shadow-raised transition cursor-pointer" onClick={() => toggleStatus(t.id)}>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className={cn('chip', priorityColors[t.priority])}>{t.priority}</span>
                        <button onClick={(e) => { e.stopPropagation(); toggleStatus(t.id); }} className="text-ink-muted hover:text-brand-500 transition">
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-ink-primary leading-snug">{t.title}</p>
                      <p className="text-xs text-ink-tertiary mt-1 line-clamp-2">{t.description}</p>
                      <div className="mt-3 h-1.5 bg-surface-sunken rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${t.progress}%` }} />
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1.5">
                          <Avatar src={t.assigneeAvatar} name={t.assignee} size="xs" />
                          <span className="text-xs text-ink-tertiary">{t.assignee}</span>
                        </div>
                        <span className="text-xs text-ink-muted">{formatDate(t.dueDate, { short: true })}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-2 flex-wrap">
                        {t.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-medium text-ink-tertiary bg-surface-sunken rounded px-1.5 py-0.5">{tag}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="card p-6 border-dashed text-center">
                      <p className="text-xs text-ink-muted">No tasks</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Card padding="md">
          {tasks.length === 0 ? (
            <EmptyState icon={<Check className="w-7 h-7" />} title="No tasks yet" description="Create your first task to get started." />
          ) : (
            <div className="space-y-2">
              {tasks.map((t) => (
                <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-sunken transition">
                  <button onClick={() => toggleStatus(t.id)} className={cn('w-5 h-5 rounded-md border-2 flex items-center justify-center transition shrink-0', t.status === 'Done' ? 'bg-brand-500 border-brand-500' : 'border-line-strong hover:border-brand-500')}>
                    {t.status === 'Done' && <Check className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={cn('text-sm font-medium', t.status === 'Done' ? 'text-ink-muted line-through' : 'text-ink-primary')}>{t.title}</p>
                    <p className="text-xs text-ink-tertiary truncate">{t.description}</p>
                  </div>
                  <span className={cn('chip hidden sm:inline-flex', priorityColors[t.priority])}>{t.priority}</span>
                  <div className="hidden md:flex items-center gap-2 w-32">
                    <div className="flex-1 h-1.5 bg-surface-sunken rounded-full overflow-hidden"><div className="h-full bg-brand-500 rounded-full" style={{ width: `${t.progress}%` }} /></div>
                    <span className="text-xs text-ink-muted">{t.progress}%</span>
                  </div>
                  <Avatar src={t.assigneeAvatar} name={t.assignee} size="xs" />
                  <span className="text-xs text-ink-muted hidden lg:block w-20 text-right">{formatDate(t.dueDate, { short: true })}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </PageTransition>
  );
}
