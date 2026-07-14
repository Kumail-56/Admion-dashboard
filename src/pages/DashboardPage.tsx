import { useState } from 'react';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts';
import {
  DollarSign, Users, ShoppingCart, Package, Eye, TrendingUp, Wallet, CheckSquare,
  ArrowUpRight, Plus, Download, UserPlus, Bell, ShoppingCart as CartIcon,
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { Card, CardHeader } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ChartTooltip } from '../components/ui/ChartTooltip';
import { PageTransition } from '../components/PageTransition';
import {
  revenueSeries, deviceBreakdown, orders, users, activity, tasks, notifications,
} from '../lib/data';
import { formatCurrency } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const stats = [
  { label: 'Total Revenue', value: '$845.2K', change: 12.5, icon: <DollarSign className="w-5 h-5" />, accent: 'brand' as const },
  { label: 'Total Users', value: '7,080', change: 8.2, icon: <Users className="w-5 h-5" />, accent: 'accent' as const },
  { label: 'Total Orders', value: '5,241', change: 5.1, icon: <ShoppingCart className="w-5 h-5" />, accent: 'info' as const },
  { label: 'Products', value: '2,184', change: 3.4, icon: <Package className="w-5 h-5" />, accent: 'warning' as const },
  { label: 'Visitors', value: '48.2K', change: 15.7, icon: <Eye className="w-5 h-5" />, accent: 'accent' as const },
  { label: 'Conversion Rate', value: '6.5%', change: 2.1, icon: <TrendingUp className="w-5 h-5" />, accent: 'brand' as const },
  { label: 'Monthly Profit', value: '$184.3K', change: 9.8, icon: <Wallet className="w-5 h-5" />, accent: 'success' as const },
  { label: 'Pending Tasks', value: '6', change: -4.2, icon: <CheckSquare className="w-5 h-5" />, accent: 'danger' as const },
];

const activityIcon = {
  create: { icon: <Plus className="w-3.5 h-3.5" />, bg: 'bg-brand-500/10 text-brand-500' },
  update: { icon: <UserPlus className="w-3.5 h-3.5" />, bg: 'bg-accent-500/10 text-accent-500' },
  delete: { icon: <Package className="w-3.5 h-3.5" />, bg: 'bg-rose-500/10 text-rose-500' },
  login: { icon: <Users className="w-3.5 h-3.5" />, bg: 'bg-sky-500/10 text-sky-500' },
  payment: { icon: <DollarSign className="w-3.5 h-3.5" />, bg: 'bg-amber-500/10 text-amber-500' },
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [range, setRange] = useState<'6m' | '12m'>('12m');
  const chartData = range === '6m' ? revenueSeries.slice(-6) : revenueSeries;

  return (
    <PageTransition>
      <PageHeader
        title="Dashboard"
        description="Welcome back — here's what's happening with your business today."
        breadcrumb={[{ label: 'App' }, { label: 'Dashboard' }]}
        actions={
          <>
            <Button variant="secondary" size="md" icon={<Download className="w-4 h-4" />}>Export</Button>
            <Button size="md" icon={<Plus className="w-4 h-4" />}>New Report</Button>
          </>
        }
      />

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => (
          <StatCard key={s.label} index={i} {...s} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2" padding="md">
          <CardHeader
            title="Revenue Overview"
            subtitle="Monthly revenue vs target"
            action={
              <div className="flex items-center gap-1 bg-surface-sunken rounded-lg p-1">
                {(['6m', '12m'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRange(r)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${range === r ? 'bg-surface-raised text-ink-primary shadow-soft' : 'text-ink-tertiary hover:text-ink-primary'}`}
                  >
                    {r === '6m' ? '6 months' : '12 months'}
                  </button>
                ))}
              </div>
            }
          />
          <div className="h-[280px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip content={<ChartTooltip currency />} />
                <Area type="monotone" dataKey="target" stroke="#3b82f6" strokeWidth={2} strokeDasharray="4 4" fill="url(#tgtGrad)" />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="md">
          <CardHeader title="Device Analytics" subtitle="Sessions by device" />
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deviceBreakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3} stroke="none">
                  {deviceBreakdown.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {deviceBreakdown.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink-secondary">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="font-semibold text-ink-primary">{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Monthly orders + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2" padding="md">
          <CardHeader title="Monthly Orders" subtitle="Orders processed per month" />
          <div className="h-[240px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgb(var(--line) / 0.4)' }} />
                <Bar dataKey="orders" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="md">
          <CardHeader title="Recent Activity" action={<button onClick={() => navigate('/notifications')} className="text-xs font-medium text-brand-500 hover:underline">View all</button>} />
          <div className="space-y-3 max-h-[240px] overflow-y-auto scrollbar-none">
            {activity.slice(0, 7).map((a) => {
              const cfg = activityIcon[a.type];
              return (
                <div key={a.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${cfg.bg}`}>
                    {cfg.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ink-secondary">
                      <span className="font-semibold text-ink-primary">{a.actor}</span> {a.action} <span className="font-medium text-ink-primary">{a.target}</span>
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">{a.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recent orders + latest users + quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2" padding="md">
          <CardHeader
            title="Recent Orders"
            action={<button onClick={() => navigate('/orders')} className="text-xs font-medium text-brand-500 hover:underline inline-flex items-center gap-0.5">View all <ArrowUpRight className="w-3 h-3" /></button>}
          />
          <div className="overflow-x-auto -mx-1">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-ink-tertiary uppercase tracking-wide">Customer</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-ink-tertiary uppercase tracking-wide hidden sm:table-cell">Product</th>
                  <th className="px-3 py-2.5 text-right text-xs font-medium text-ink-tertiary uppercase tracking-wide">Amount</th>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-ink-tertiary uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 6).map((o) => (
                  <tr key={o.id} className="border-b border-line last:border-0 hover:bg-surface-sunken transition">
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar src={o.customerAvatar} name={o.customer} size="sm" />
                        <div className="min-w-0">
                          <p className="font-medium text-ink-primary truncate">{o.customer}</p>
                          <p className="text-xs text-ink-muted truncate">{o.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-ink-secondary hidden sm:table-cell">{o.product}</td>
                    <td className="px-3 py-3 text-right font-semibold text-ink-primary">{formatCurrency(o.amount)}</td>
                    <td className="px-3 py-3"><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-4">
          <Card padding="md">
            <CardHeader title="Quick Actions" />
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: <UserPlus className="w-4 h-4" />, label: 'Add User', to: '/users' },
                { icon: <Package className="w-4 h-4" />, label: 'Add Product', to: '/products' },
                { icon: <CartIcon className="w-4 h-4" />, label: 'New Order', to: '/orders' },
                { icon: <Bell className="w-4 h-4" />, label: 'Alerts', to: '/notifications' },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => navigate(a.to)}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border border-line hover:border-brand-500/40 hover:bg-brand-500/5 transition group"
                >
                  <span className="w-9 h-9 rounded-lg bg-surface-sunken group-hover:bg-brand-500/10 group-hover:text-brand-500 flex items-center justify-center text-ink-tertiary transition">{a.icon}</span>
                  <span className="text-xs font-medium text-ink-secondary">{a.label}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card padding="md">
            <CardHeader title="Latest Users" action={<button onClick={() => navigate('/users')} className="text-xs font-medium text-brand-500 hover:underline">View all</button>} />
            <div className="space-y-3">
              {users.slice(0, 4).map((u) => (
                <div key={u.id} className="flex items-center gap-3">
                  <Avatar src={u.avatar} name={u.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-primary truncate">{u.name}</p>
                    <p className="text-xs text-ink-muted truncate">{u.role}</p>
                  </div>
                  <StatusBadge status={u.status} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Tasks + notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Card padding="md">
          <CardHeader title="Pending Tasks" subtitle={`${tasks.filter(t => t.status !== 'Done').length} active tasks`} action={<button onClick={() => navigate('/tasks')} className="text-xs font-medium text-brand-500 hover:underline">View all</button>} />
          <div className="space-y-3">
            {tasks.filter(t => t.status !== 'Done').slice(0, 4).map((t) => (
              <div key={t.id} className="flex items-center gap-3">
                <Avatar src={t.assigneeAvatar} name={t.assignee} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink-primary truncate">{t.title}</p>
                  <div className="mt-1.5 h-1.5 bg-surface-sunken rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${t.progress}%` }} />
                  </div>
                </div>
                <span className="text-xs font-semibold text-ink-secondary shrink-0">{t.progress}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="md">
          <CardHeader title="Notifications" action={<button onClick={() => navigate('/notifications')} className="text-xs font-medium text-brand-500 hover:underline">View all</button>} />
          <div className="space-y-3">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="flex items-start gap-3">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.read ? 'bg-line-strong' : 'bg-brand-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink-primary">{n.title}</p>
                  <p className="text-xs text-ink-tertiary truncate">{n.description}</p>
                </div>
                <span className="text-xs text-ink-muted shrink-0">{n.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
