import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Eye } from 'lucide-react';
import { fetchUsers } from '@/api';
import type { User } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, Tabs, Button, LoadingSkeleton, Badge } from '@/components/ui';

const roleTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'buyer', label: 'Buyers' },
  { key: 'supplier', label: 'Suppliers' },
  { key: 'admin', label: 'Admins' },
];

export function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    fetchUsers().then((u) => {
      setUsers(u);
      setLoading(false);
    });
  }, []);

  const filtered = users.filter((u) => tab === 'all' || u.role === tab);

  const columns = [
    {
      key: 'name', header: 'User',
      render: (u: User) => (
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-100 text-forest-700 text-xs font-semibold">{u.initials}</div>
          <div>
            <p className="text-sm font-medium text-ink-900">{u.name}</p>
            <p className="text-xs text-ink-500">{u.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'organization', header: 'Organization', render: (u: User) => <span className="text-ink-600">{u.organizationName ?? '—'}</span> },
    { key: 'role', header: 'Role', render: (u: User) => <Badge variant={u.role === 'admin' ? 'amber' : u.role === 'supplier' ? 'teal' : 'blue'}>{u.role}</Badge> },
    { key: 'status', header: 'Status', render: (u: User) => <Badge variant={u.status === 'active' ? 'green' : 'gray'}>{u.status}</Badge> },
    { key: 'created', header: 'Created', sortable: true, sortValue: (u: User) => u.createdAt, render: (u: User) => <span className="text-ink-600">{new Date(u.createdAt).toLocaleDateString()}</span> },
    { key: 'actions', header: '', align: 'right' as const, render: (u: User) => <Link to={`/app/admin/users/${u.id}`}><Button variant="ghost" size="sm" leftIcon={<Eye className="h-3.5 w-3.5" />}>View</Button></Link> },
  ];

  return (
    <div>
      <PageHeader
        title="User Management"
        description="Manage user accounts across the platform."
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Users' }]}
      />

      <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
        <div className="px-5 pt-4">
          <Tabs tabs={roleTabs} active={tab} onChange={setTab} />
        </div>
        {loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Users className="h-10 w-10 text-ink-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-ink-700">No users found</p>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(u) => u.id} />
        )}
      </div>
    </div>
  );
}
