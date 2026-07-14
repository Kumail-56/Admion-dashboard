import { useMemo, useState } from 'react';
import { Search, Plus, Filter, Download, Eye, Pencil, Trash2, ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { StatusBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable, type Column } from '../components/ui/DataTable';
import { Pagination } from '../components/ui/Pagination';
import { Modal, ConfirmDialog } from '../components/ui/Modal';
import { useToast } from '../contexts/ToastContext';
import { PageTransition } from '../components/PageTransition';
import { users as seedUsers, type AppUser } from '../lib/data';
import { formatCurrency, formatDate } from '../lib/utils';

const PAGE_SIZE = 8;
const roles = ['All', 'Admin', 'Manager', 'Editor', 'Viewer', 'Customer'];
const statuses = ['All', 'Active', 'Invited', 'Suspended'];

export default function UsersPage() {
  const toast = useToast();
  const [data, setData] = useState<AppUser[]>(seedUsers);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [viewUser, setViewUser] = useState<AppUser | null>(null);
  const [deleteUser, setDeleteUser] = useState<AppUser | null>(null);

  const filtered = useMemo(() => {
    let result = data.filter((u) => {
      const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = role === 'All' || u.role === role;
      const matchesStatus = status === 'All' || u.status === status;
      return matchesSearch && matchesRole && matchesStatus;
    });
    result = [...result].sort((a, b) => {
      const av = a[sortKey as keyof AppUser];
      const bv = b[sortKey as keyof AppUser];
      if (typeof av === 'number' && typeof bv === 'number') return sortDir === 'asc' ? av - bv : bv - av;
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return result;
  }, [data, search, role, status, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const confirmDelete = () => {
    if (!deleteUser) return;
    setData((d) => d.filter((u) => u.id !== deleteUser.id));
    toast({ type: 'success', title: 'User deleted', message: `${deleteUser.name} has been removed.` });
  };

  const columns: Column<AppUser>[] = [
    {
      key: 'name', header: 'User', sortable: true,
      render: (u) => (
        <div className="flex items-center gap-3">
          <Avatar src={u.avatar} name={u.name} size="sm" />
          <div className="min-w-0">
            <p className="font-medium text-ink-primary truncate">{u.name}</p>
            <p className="text-xs text-ink-muted truncate">{u.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Role', sortable: true, render: (u) => <span className="text-ink-secondary">{u.role}</span> },
    { key: 'status', header: 'Status', sortable: true, render: (u) => <StatusBadge status={u.status} /> },
    { key: 'location', header: 'Location', render: (u) => <span className="text-ink-secondary hidden md:table-cell">{u.location}</span> },
    { key: 'spend', header: 'Spend', sortable: true, align: 'right', render: (u) => <span className="font-semibold text-ink-primary">{formatCurrency(u.spend)}</span> },
    { key: 'joined', header: 'Joined', sortable: true, render: (u) => <span className="text-ink-secondary hidden lg:table-cell">{formatDate(u.joined, { short: true })}</span> },
    {
      key: 'actions', header: '', align: 'right',
      render: (u) => (
        <div className="flex items-center justify-end gap-1">
          <button onClick={(e) => { e.stopPropagation(); setViewUser(u); }} className="p-1.5 rounded-lg text-ink-tertiary hover:bg-surface-sunken hover:text-ink-primary transition" title="View"><Eye className="w-4 h-4" /></button>
          <button onClick={(e) => { e.stopPropagation(); toast({ type: 'info', title: 'Edit user', message: 'Edit form would open here.' }); }} className="p-1.5 rounded-lg text-ink-tertiary hover:bg-surface-sunken hover:text-ink-primary transition" title="Edit"><Pencil className="w-4 h-4" /></button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteUser(u); }} className="p-1.5 rounded-lg text-ink-tertiary hover:bg-rose-500/10 hover:text-rose-500 transition" title="Delete"><Trash2 className="w-4 h-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <PageTransition>
      <PageHeader
        title="Users"
        description="Manage your team members and their account permissions."
        breadcrumb={[{ label: 'App' }, { label: 'Users' }]}
        actions={
          <>
            <Button variant="secondary" icon={<Download className="w-4 h-4" />}>Export</Button>
            <Button icon={<Plus className="w-4 h-4" />} onClick={() => toast({ type: 'info', title: 'Add user', message: 'Invite form would open here.' })}>Add User</Button>
          </>
        }
      />

      <Card padding="md">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search users…"
              className="input pl-9"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <select
                value={role}
                onChange={(e) => { setRole(e.target.value); setPage(1); }}
                className="input pr-8 appearance-none cursor-pointer text-sm py-2"
              >
                {roles.map((r) => <option key={r} value={r}>{r === 'All' ? 'All Roles' : r}</option>)}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none" />
            </div>
            <div className="relative">
              <select
                value={status}
                onChange={(e) => { setStatus(e.target.value); setPage(1); }}
                className="input pr-8 appearance-none cursor-pointer text-sm py-2"
              >
                {statuses.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Status' : s}</option>)}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none" />
            </div>
            <Button variant="secondary" size="md" icon={<Filter className="w-4 h-4" />} className="hidden sm:inline-flex">More</Button>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={paged}
          rowKey={(u) => u.id}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={handleSort}
          onRowClick={(u) => setViewUser(u)}
          empty="No users match your filters."
        />

        <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} total={filtered.length} pageSize={PAGE_SIZE} />
      </Card>

      {/* View modal */}
      <Modal
        open={!!viewUser}
        onClose={() => setViewUser(null)}
        title="User Details"
        size="md"
      >
        {viewUser && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar src={viewUser.avatar} name={viewUser.name} size="lg" />
              <div>
                <h3 className="text-lg font-semibold font-display text-ink-primary">{viewUser.name}</h3>
                <p className="text-sm text-ink-tertiary">{viewUser.email}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <StatusBadge status={viewUser.status} />
                  <span className="text-xs text-ink-muted">{viewUser.role}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                { label: 'Location', value: viewUser.location },
                { label: 'Total Spend', value: formatCurrency(viewUser.spend) },
                { label: 'Orders', value: String(viewUser.orders) },
                { label: 'Joined', value: formatDate(viewUser.joined) },
                { label: 'Last Active', value: formatDate(viewUser.lastActive, { relative: true }) },
                { label: 'User ID', value: viewUser.id },
              ].map((f) => (
                <div key={f.label} className="p-3 rounded-xl bg-surface-sunken">
                  <p className="text-xs text-ink-muted">{f.label}</p>
                  <p className="font-medium text-ink-primary mt-0.5 truncate">{f.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteUser}
        onClose={() => setDeleteUser(null)}
        onConfirm={confirmDelete}
        title="Delete user?"
        message={`Are you sure you want to delete ${deleteUser?.name}? This action cannot be undone.`}
        confirmLabel="Delete"
        danger
      />
    </PageTransition>
  );
}
