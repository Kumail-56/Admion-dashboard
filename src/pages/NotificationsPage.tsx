import { useState } from 'react';
import { Bell, Check, CheckCheck, Trash2, ShoppingCart, User, AlertTriangle, CreditCard, MessageSquare, Settings } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { useToast } from '../contexts/ToastContext';
import { PageTransition } from '../components/PageTransition';
import { notifications as seed, type NotificationItem } from '../lib/data';
import { cn } from '../lib/utils';

const typeIcon: Record<NotificationItem['type'], { icon: typeof Bell; bg: string }> = {
  order: { icon: ShoppingCart, bg: 'bg-brand-500/10 text-brand-500' },
  user: { icon: User, bg: 'bg-accent-500/10 text-accent-500' },
  system: { icon: Settings, bg: 'bg-sky-500/10 text-sky-500' },
  message: { icon: MessageSquare, bg: 'bg-violet-500/10 text-violet-500' },
  alert: { icon: AlertTriangle, bg: 'bg-amber-500/10 text-amber-500' },
  billing: { icon: CreditCard, bg: 'bg-rose-500/10 text-rose-500' },
  payment: { icon: CreditCard, bg: 'bg-brand-500/10 text-brand-500' },
};

const filters = ['All', 'Unread', 'order', 'user', 'alert', 'billing', 'system', 'message'];

export default function NotificationsPage() {
  const toast = useToast();
  const [items, setItems] = useState<NotificationItem[]>(seed);
  const [filter, setFilter] = useState('All');

  const filtered = items.filter((n) => {
    if (filter === 'All') return true;
    if (filter === 'Unread') return !n.read;
    return n.type === filter;
  });

  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    toast({ type: 'success', title: 'All caught up', message: 'Marked all notifications as read.' });
  };

  const toggleRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <PageTransition>
      <PageHeader
        title="Notifications"
        description={`${unreadCount} unread notification${unreadCount === 1 ? '' : 's'}`}
        breadcrumb={[{ label: 'App' }, { label: 'Notifications' }]}
        actions={unreadCount > 0 && <Button variant="secondary" icon={<CheckCheck className="w-4 h-4" />} onClick={markAllRead}>Mark all read</Button>}
      />

      <Card padding="md">
        <div className="flex items-center gap-1.5 mb-4 overflow-x-auto scrollbar-none pb-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-lg transition whitespace-nowrap capitalize',
                filter === f ? 'bg-brand-600 text-white shadow-soft' : 'text-ink-tertiary hover:text-ink-primary hover:bg-surface-sunken',
              )}
            >
              {f === 'All' ? 'All' : f === 'Unread' ? 'Unread' : f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={<Bell className="w-7 h-7" />} title="No notifications" description="You're all caught up. New notifications will appear here." />
        ) : (
          <div className="space-y-1">
            {filtered.map((n) => {
              const cfg = typeIcon[n.type];
              const Icon = cfg.icon;
              return (
                <div
                  key={n.id}
                  className={cn(
                    'flex items-start gap-3 p-3 rounded-xl border transition group',
                    n.read ? 'border-line bg-transparent' : 'border-brand-500/20 bg-brand-500/5',
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', cfg.bg)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink-primary">{n.title}</p>
                      {!n.read && <span className="w-2 h-2 bg-brand-500 rounded-full shrink-0" />}
                    </div>
                    <p className="text-sm text-ink-tertiary mt-0.5">{n.description}</p>
                    <p className="text-xs text-ink-muted mt-1">{n.time}</p>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                    <button onClick={() => toggleRead(n.id)} className="p-1.5 rounded-lg text-ink-tertiary hover:bg-surface-sunken hover:text-ink-primary transition" title={n.read ? 'Mark unread' : 'Mark read'}>
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => remove(n.id)} className="p-1.5 rounded-lg text-ink-tertiary hover:bg-rose-500/10 hover:text-rose-500 transition" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </PageTransition>
  );
}
