import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { Eye, TrendingUp, MousePointerClick, Clock } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { Card, CardHeader } from '../components/ui/Card';
import { ChartTooltip } from '../components/ui/ChartTooltip';
import { PageTransition } from '../components/PageTransition';
import {
  revenueSeries, userGrowthSeries, trafficSeries, deviceBreakdown,
  countryBreakdown, browserBreakdown, salesByCategory, conversionFunnel,
} from '../lib/data';
import { formatNumber, formatCurrency } from '../lib/utils';

export default function AnalyticsPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Analytics"
        description="Deep dive into your traffic, conversion, and growth metrics."
        breadcrumb={[{ label: 'App' }, { label: 'Analytics' }]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard index={0} label="Page Views" value={formatNumber(482300, true)} change={14.2} icon={<Eye className="w-5 h-5" />} accent="brand" />
        <StatCard index={1} label="Avg. Session" value="4m 12s" change={6.8} icon={<Clock className="w-5 h-5" />} accent="accent" />
        <StatCard index={2} label="Bounce Rate" value="32.4%" change={-3.1} icon={<MousePointerClick className="w-5 h-5" />} accent="warning" />
        <StatCard index={3} label="Conversion" value="6.5%" change={2.1} icon={<TrendingUp className="w-5 h-5" />} accent="brand" />
      </div>

      {/* Revenue + user growth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <Card padding="md">
          <CardHeader title="Revenue & Orders" subtitle="Trailing 12 months" />
          <div className="h-[280px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="aRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip content={<ChartTooltip currency />} />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#aRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="md">
          <CardHeader title="User Growth" subtitle="Total users and new sign-ups" />
          <div className="h-[280px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userGrowthSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatNumber(v, true)} />
                <Tooltip content={<ChartTooltip />} />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="new" stroke="#10b981" strokeWidth={2.5} dot={false} strokeDasharray="4 4" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Traffic analytics */}
      <Card className="mb-6" padding="md">
        <CardHeader title="Traffic Analytics" subtitle="Weekly sessions by source" />
        <div className="h-[300px] -ml-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trafficSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="tOrg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.25} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                <linearGradient id="tDir" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity={0.25} /><stop offset="100%" stopColor="#3b82f6" stopOpacity={0} /></linearGradient>
                <linearGradient id="tSoc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} /><stop offset="100%" stopColor="#f59e0b" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="organic" stroke="#10b981" strokeWidth={2} fill="url(#tOrg)" />
              <Area type="monotone" dataKey="direct" stroke="#3b82f6" strokeWidth={2} fill="url(#tDir)" />
              <Area type="monotone" dataKey="social" stroke="#f59e0b" strokeWidth={2} fill="url(#tSoc)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Device + country + browser breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card padding="md">
          <CardHeader title="Device Analytics" />
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deviceBreakdown} dataKey="value" nameKey="name" innerRadius={50} outerRadius={75} paddingAngle={3} stroke="none">
                  {deviceBreakdown.map((d) => <Cell key={d.name} fill={d.color} />)}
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

        <Card padding="md">
          <CardHeader title="Country Analytics" />
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={countryBreakdown} dataKey="value" nameKey="name" innerRadius={50} outerRadius={75} paddingAngle={3} stroke="none">
                  {countryBreakdown.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {countryBreakdown.map((d) => (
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

        <Card padding="md">
          <CardHeader title="Browser Analytics" />
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={browserBreakdown} dataKey="value" nameKey="name" innerRadius={50} outerRadius={75} paddingAngle={3} stroke="none">
                  {browserBreakdown.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {browserBreakdown.map((d) => (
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

      {/* Sales by category + conversion funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card padding="md">
          <CardHeader title="Sales by Category" subtitle="Revenue breakdown" />
          <div className="h-[280px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByCategory} layout="vertical" margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <YAxis type="category" dataKey="category" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} width={80} />
                <Tooltip content={<ChartTooltip currency />} cursor={{ fill: 'rgb(var(--line) / 0.4)' }} />
                <Bar dataKey="sales" fill="#10b981" radius={[0, 6, 6, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="md">
          <CardHeader title="Conversion Funnel" subtitle="From visitor to paid customer" />
          <div className="space-y-4 pt-2">
            {conversionFunnel.map((stage) => {
              const widthPct = (stage.value / conversionFunnel[0].value) * 100;
              return (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-ink-secondary">{stage.stage}</span>
                    <span className="text-sm font-semibold text-ink-primary">{formatNumber(stage.value)} <span className="text-ink-muted font-normal">({stage.rate}%)</span></span>
                  </div>
                  <div className="h-9 bg-surface-sunken rounded-lg overflow-hidden">
                    <div
                      className="h-full rounded-lg flex items-center px-3 text-xs font-semibold text-white transition-all"
                      style={{ width: `${widthPct}%`, background: `linear-gradient(90deg, #10b981, #059669)` }}
                    >
                      {stage.rate}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 pt-4 border-t border-line grid grid-cols-3 gap-3 text-center">
            <div><p className="text-xs text-ink-muted">Total Revenue</p><p className="text-sm font-bold text-ink-primary">{formatCurrency(94500)}</p></div>
            <div><p className="text-xs text-ink-muted">Avg. Order</p><p className="text-sm font-bold text-ink-primary">{formatCurrency(139.6)}</p></div>
            <div><p className="text-xs text-ink-muted">Refund Rate</p><p className="text-sm font-bold text-ink-primary">2.1%</p></div>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
