import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalIcon, List } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useToast } from '../contexts/ToastContext';
import { PageTransition } from '../components/PageTransition';
import { calendarEvents, type CalendarEvent } from '../lib/data';
import { cn } from '../lib/utils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const typeColors: Record<CalendarEvent['type'], string> = {
  meeting: 'bg-brand-500',
  deadline: 'bg-rose-500',
  review: 'bg-accent-500',
  personal: 'bg-amber-500',
};
const typeBg: Record<CalendarEvent['type'], string> = {
  meeting: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
  deadline: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  review: 'bg-accent-500/10 text-accent-600 dark:text-accent-400',
  personal: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
};

function getMonthMatrix(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function CalendarPage() {
  const toast = useToast();
  const [view, setView] = useState<'month' | 'week'>('month');
  const [cursor, setCursor] = useState(new Date());
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const today = new Date().toDateString();

  const cells = getMonthMatrix(year, month);
  const monthName = cursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const eventsForDate = (date: Date) =>
    calendarEvents.filter((e) => e.date === date.toISOString().slice(0, 10));

  const upcoming = [...calendarEvents]
    .filter((e) => new Date(e.date) >= new Date(new Date().setHours(0, 0, 0, 0)))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  const weekStart = new Date(cursor);
  weekStart.setDate(cursor.getDate() - cursor.getDay());
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  return (
    <PageTransition>
      <PageHeader
        title="Calendar"
        description="Plan meetings, deadlines, and events."
        breadcrumb={[{ label: 'App' }, { label: 'Calendar' }]}
        actions={
          <>
            <div className="flex items-center gap-1 bg-surface-sunken rounded-lg p-1">
              <button onClick={() => setView('month')} className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition flex items-center gap-1.5', view === 'month' ? 'bg-surface-raised text-ink-primary shadow-soft' : 'text-ink-tertiary')}><CalIcon className="w-3.5 h-3.5" />Month</button>
              <button onClick={() => setView('week')} className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition flex items-center gap-1.5', view === 'week' ? 'bg-surface-raised text-ink-primary shadow-soft' : 'text-ink-tertiary')}><List className="w-3.5 h-3.5" />Week</button>
            </div>
            <Button icon={<Plus className="w-4 h-4" />} onClick={() => toast({ type: 'info', title: 'New event', message: 'Event form would open here.' })}>New Event</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2" padding="md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold font-display text-ink-primary">{monthName}</h3>
            <div className="flex items-center gap-1">
              <button onClick={() => setCursor(new Date(year, month - 1, 1))} className="btn-ghost p-2"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={() => setCursor(new Date())} className="btn-ghost px-3 py-1.5 text-xs font-medium">Today</button>
              <button onClick={() => setCursor(new Date(year, month + 1, 1))} className="btn-ghost p-2"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          {view === 'month' ? (
            <div>
              <div className="grid grid-cols-7 gap-1 mb-1">
                {WEEKDAYS.map((d) => (
                  <div key={d} className="text-center text-xs font-semibold text-ink-muted py-2">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {cells.map((date, i) => {
                  if (!date) return <div key={i} className="aspect-square rounded-lg" />;
                  const dayEvents = eventsForDate(date);
                  const isToday = date.toDateString() === today;
                  return (
                    <div
                      key={i}
                      className={cn(
                        'aspect-square rounded-lg border p-1.5 flex flex-col gap-1 transition hover:border-line-strong',
                        isToday ? 'border-brand-500 bg-brand-500/5' : 'border-line',
                      )}
                    >
                      <span className={cn('text-xs font-medium', isToday ? 'text-brand-600 dark:text-brand-400' : 'text-ink-secondary')}>{date.getDate()}</span>
                      <div className="flex-1 space-y-0.5 overflow-hidden">
                        {dayEvents.slice(0, 2).map((e) => (
                          <div key={e.id} className={cn('text-[10px] font-medium px-1 py-0.5 rounded truncate', typeBg[e.type])}>
                            {e.time} {e.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && <p className="text-[10px] text-ink-muted px-1">+{dayEvents.length - 2} more</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-2">
              {weekDays.map((date) => {
                const dayEvents = eventsForDate(date);
                const isToday = date.toDateString() === today;
                return (
                  <div key={date.toISOString()} className={cn('rounded-xl border p-3 min-h-[200px]', isToday ? 'border-brand-500 bg-brand-500/5' : 'border-line')}>
                    <p className={cn('text-xs font-semibold mb-2', isToday ? 'text-brand-600 dark:text-brand-400' : 'text-ink-muted')}>
                      {WEEKDAYS[date.getDay()]} {date.getDate()}
                    </p>
                    <div className="space-y-1.5">
                      {dayEvents.map((e) => (
                        <div key={e.id} className={cn('text-xs p-2 rounded-lg', typeBg[e.type])}>
                          <p className="font-medium">{e.time}</p>
                          <p className="truncate">{e.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card padding="md">
            <CardHeader title="Upcoming Events" />
            <div className="space-y-3">
              {upcoming.map((e) => (
                <div key={e.id} className="flex items-start gap-3">
                  <div className={cn('w-1 self-stretch rounded-full', typeColors[e.type])} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-primary">{e.title}</p>
                    <p className="text-xs text-ink-muted">
                      {new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {e.time}
                    </p>
                    <p className="text-xs text-ink-tertiary mt-0.5">{e.attendees.join(', ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="md">
            <CardHeader title="Event Types" />
            <div className="space-y-2">
              {(Object.keys(typeColors) as CalendarEvent['type'][]).map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm">
                  <span className={cn('w-3 h-3 rounded-full', typeColors[t])} />
                  <span className="text-ink-secondary capitalize">{t}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
