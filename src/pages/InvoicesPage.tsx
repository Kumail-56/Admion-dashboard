import { useMemo, useState } from 'react';
import { Search, Download, FileText } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable, type Column } from '../components/ui/DataTable';
import { Pagination } from '../components/ui/Pagination';
import { PageTransition } from '../components/PageTransition';
import { invoices as seedInvoices, type Invoice } from '../lib/data';
import { formatCurrency, formatDate } from '../lib/utils';

const PAGE_SIZE = 10;
const statusFilters = ['All', 'Paid', 'Pending', 'Overdue', 'Draft'];

export default function InvoicesPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return seedInvoices.filter((inv) => {
      const matchesSearch = inv.number.toLowerCase().includes(search.toLowerCase()) || inv.client.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = status === 'All' || inv.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = [
    { label: 'Total Invoiced', value: formatCurrency(seedInvoices.reduce((s, i) => s + i.amount, 0)) },
    { label: 'Paid', value: formatCurrency(seedInvoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0)) },
    { label: 'Outstanding', value: formatCurrency(seedInvoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0)) },
    { label: 'Overdue', value: String(seedInvoices.filter(i => i.status === 'Overdue').length) },
  ];

  const columns: Column<Invoice>[] = [
    { key: 'number', header: 'Invoice #', sortable: true, render: (i) => <span className="font-mono text-xs font-medium text-ink-primary">{i.number}</span> },
    {
      key: 'client', header: 'Client',
      render: (i) => (
        <div className="flex items-center gap-2.5">
          <Avatar src={i.clientAvatar} name={i.client} size="sm" />
          <span className="font-medium text-ink-primary">{i.client}</span>
        </div>
      ),
    },
    { key: 'issued', header: 'Issued', sortable: true, render: (i) => <span className="text-ink-secondary">{formatDate(i.issued, { short: true })}</span> },
    { key: 'due', header: 'Due', sortable: true, render: (i) => <span className="text-ink-secondary">{formatDate(i.due, { short: true })}</span> },
    { key: 'amount', header: 'Amount', align: 'right', sortable: true, render: (i) => <span className="font-semibold text-ink-primary">{formatCurrency(i.amount)}</span> },
    { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
  ];

  return (
    <PageTransition>
      <PageHeader
        title="Invoices"
        description="Manage billing and track invoice payments."
        breadcrumb={[{ label: 'App' }, { label: 'Invoices' }]}
        actions={<Button variant="secondary" icon={<Download className="w-4 h-4" />}>Download All</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-ink-muted">{s.label}</p>
            <p className="text-xl font-bold font-display text-ink-primary mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <Card padding="md">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search invoices…" className="input pl-9" />
          </div>
          <div className="flex items-center gap-1 bg-surface-sunken rounded-xl p-1">
            {statusFilters.map((s) => (
              <button key={s} onClick={() => { setStatus(s); setPage(1); }} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${status === s ? 'bg-surface-raised text-ink-primary shadow-soft' : 'text-ink-tertiary hover:text-ink-primary'}`}>{s}</button>
            ))}
          </div>
        </div>

        <DataTable columns={columns} data={paged} rowKey={(i) => i.id} empty={<div className="flex flex-col items-center gap-2 py-8"><FileText className="w-8 h-8 text-ink-muted" /><p className="text-sm text-ink-tertiary">No invoices found.</p></div>} />
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} total={filtered.length} pageSize={PAGE_SIZE} />
      </Card>
    </PageTransition>
  );
}
