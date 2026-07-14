import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart, Pie, PieChart, Cell } from 'recharts';
import { Download, FileBarChart } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ChartTooltip } from '../components/ui/ChartTooltip';
import { PageTransition } from '../components/PageTransition';
import { revenueSeries, salesByCategory } from '../lib/data';
import { formatCurrency } from '../lib/utils';

const reports = [
  { id: 'r1', name: 'Q4 Revenue Report', period: 'Oct – Dec 2024', size: '2.4 MB', date: 'Jan 3, 2025', type: 'Revenue' },
  { id: 'r2', name: 'User Acquisition Report', period: '2024 Full Year', size: '1.8 MB', date: 'Jan 2, 2025', type: 'Users' },
  { id: 'r3', name: 'Product Performance', period: 'Q4 2024', size: '3.1 MB', date: 'Dec 31, 2024', type: 'Products' },
  { id: 'r4', name: 'Customer Retention', period: 'H2 2024', size: '1.2 MB', date: 'Dec 28, 2024', type: 'Customers' },
  { id: 'r5', name: 'Traffic & SEO Report', period: 'December 2024', size: '2.7 MB', date: 'Dec 27, 2024', type: 'Traffic' },
];

export default function ReportsPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Reports"
        description="Generate, view, and download business reports."
        breadcrumb={[{ label: 'App' }, { label: 'Reports' }]}
        actions={<Button icon={<Download className="w-4 h-4" />}>Generate Report</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card className="lg:col-span-2" padding="md">
          <CardHeader title="Revenue Trend" subtitle="Monthly revenue (12 months)" />
          <div className="h-[260px] -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs><linearGradient id="repRev" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.3} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip content={<ChartTooltip currency />} />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#repRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="md">
          <CardHeader title="By Category" />
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={salesByCategory} dataKey="sales" nameKey="category" innerRadius={50} outerRadius={75} paddingAngle={2} stroke="none">
                {['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'].map((c, i) => <Cell key={i} fill={c} />)}
              </Pie><Tooltip content={<ChartTooltip currency />} /></PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {salesByCategory.slice(0, 4).map((c, i) => (
              <div key={c.category} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink-secondary"><span className="w-2.5 h-2.5 rounded-full" style={{ background: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'][i] }} />{c.category}</span>
                <span className="font-semibold text-ink-primary">{formatCurrency(c.sales)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mb-4" padding="md">
        <CardHeader title="Monthly Orders" />
        <div className="h-[240px] -ml-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--line))" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--ink-tertiary))' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgb(var(--line) / 0.4)' }} />
              <Bar dataKey="orders" fill="#3b82f6" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card padding="md">
        <CardHeader title="Generated Reports" subtitle="Download or view past reports" action={<Button variant="secondary" size="sm" icon={<Download className="w-3.5 h-3.5" />}>Export All</Button>} />
        <div className="overflow-x-auto -mx-1">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-line">
              {['Report', 'Period', 'Type', 'Size', 'Date', ''].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium text-ink-tertiary uppercase tracking-wide">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id} className="border-b border-line last:border-0 hover:bg-surface-sunken transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-brand-500/10 text-brand-500 flex items-center justify-center"><FileBarChart className="w-4 h-4" /></div>
                      <span className="font-medium text-ink-primary">{r.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-secondary">{r.period}</td>
                  <td className="px-4 py-3"><span className="chip bg-surface-sunken text-ink-secondary">{r.type}</span></td>
                  <td className="px-4 py-3 text-ink-tertiary">{r.size}</td>
                  <td className="px-4 py-3 text-ink-tertiary">{r.date}</td>
                  <td className="px-4 py-3 text-right"><button className="btn-ghost p-2" title="Download"><Download className="w-4 h-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageTransition>
  );
}
