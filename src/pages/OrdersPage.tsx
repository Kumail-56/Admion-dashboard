import { useMemo, useState } from 'react';
import { Search, Download, Eye } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable, type Column } from '../components/ui/DataTable';
import { Pagination } from '../components/ui/Pagination';
import { Modal } from '../components/ui/Modal';
import { PageTransition } from '../components/PageTransition';
import { orders as seedOrders, type Order } from '../lib/data';
import { formatCurrency, formatDate } from '../lib/utils';

const PAGE_SIZE = 10;
const statusFilters = ['All', 'Paid', 'Pending', 'Refunded', 'Failed'];

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [viewOrder, setViewOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    return seedOrders.filter((o) => {
      const matchesSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = status === 'All' || o.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = [
    { label: 'Total Orders', value: String(seedOrders.length), tone: 'text-ink-primary' },
    { label: 'Paid', value: String(seedOrders.filter(o => o.status === 'Paid').length), tone: 'text-brand-500' },
    { label: 'Pending', value: String(seedOrders.filter(o => o.status === 'Pending').length), tone: 'text-amber-500' },
    { label: 'Revenue', value: formatCurrency(seedOrders.filter(o => o.status === 'Paid').reduce((s, o) => s + o.amount, 0)), tone: 'text-ink-primary' },
  ];

  const columns: Column<Order>[] = [
    {
      key: 'id', header: 'Order', sortable: true,
      render: (o) => <div><p className="font-mono text-xs text-ink-primary font-medium">{o.id}</p><p className="text-xs text-ink-muted">{formatDate(o.date, { short: true })}</p></div>,
    },
    {
      key: 'customer', header: 'Customer',
      render: (o) => (
        <div className="flex items-center gap-2.5">
          <Avatar src={o.customerAvatar} name={o.customer} size="sm" />
          <div className="min-w-0"><p className="font-medium text-ink-primary truncate">{o.customer}</p><p className="text-xs text-ink-muted truncate">{o.email}</p></div>
        </div>
      ),
    },
    { key: 'product', header: 'Product', render: (o) => <span className="text-ink-secondary hidden md:table-cell">{o.product}</span> },
    { key: 'channel', header: 'Channel', render: (o) => <span className="text-ink-secondary hidden lg:table-cell">{o.channel}</span> },
    { key: 'amount', header: 'Amount', align: 'right', sortable: true, render: (o) => <span className="font-semibold text-ink-primary">{formatCurrency(o.amount)}</span> },
    { key: 'status', header: 'Status', render: (o) => <StatusBadge status={o.status} /> },
    { key: 'actions', header: '', align: 'right', render: (o) => <button onClick={(e) => { e.stopPropagation(); setViewOrder(o); }} className="p-1.5 rounded-lg text-ink-tertiary hover:bg-surface-sunken hover:text-ink-primary transition"><Eye className="w-4 h-4" /></button> },
  ];

  return (
    <PageTransition>
      <PageHeader
        title="Orders"
        description="Track and manage all customer orders."
        breadcrumb={[{ label: 'App' }, { label: 'Orders' }]}
        actions={<Button variant="secondary" icon={<Download className="w-4 h-4" />}>Export CSV</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-ink-muted">{s.label}</p>
            <p className={`text-xl font-bold font-display mt-1 ${s.tone}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <Card padding="md">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search orders…" className="input pl-9" />
          </div>
          <div className="flex items-center gap-1 bg-surface-sunken rounded-xl p-1">
            {statusFilters.map((s) => (
              <button key={s} onClick={() => { setStatus(s); setPage(1); }} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${status === s ? 'bg-surface-raised text-ink-primary shadow-soft' : 'text-ink-tertiary hover:text-ink-primary'}`}>{s}</button>
            ))}
          </div>
        </div>

        <DataTable columns={columns} data={paged} rowKey={(o) => o.id} onRowClick={(o) => setViewOrder(o)} empty="No orders found." />
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} total={filtered.length} pageSize={PAGE_SIZE} />
      </Card>

      <Modal open={!!viewOrder} onClose={() => setViewOrder(null)} title="Order Details" size="md">
        {viewOrder && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-sm font-semibold text-ink-primary">{viewOrder.id}</p>
                <p className="text-xs text-ink-muted">{formatDate(viewOrder.date)}</p>
              </div>
              <StatusBadge status={viewOrder.status} />
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-sunken">
              <Avatar src={viewOrder.customerAvatar} name={viewOrder.customer} size="md" />
              <div><p className="font-medium text-ink-primary">{viewOrder.customer}</p><p className="text-xs text-ink-muted">{viewOrder.email}</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[{ l: 'Product', v: viewOrder.product }, { l: 'Channel', v: viewOrder.channel }, { l: 'Amount', v: formatCurrency(viewOrder.amount) }, { l: 'Date', v: formatDate(viewOrder.date) }].map((f) => (
                <div key={f.l} className="p-3 rounded-xl bg-surface-sunken"><p className="text-xs text-ink-muted">{f.l}</p><p className="font-medium text-ink-primary mt-0.5">{f.v}</p></div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
