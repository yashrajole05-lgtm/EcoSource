import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Eye } from 'lucide-react';
import { fetchOrganizations } from '@/api';
import type { Organization } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, VerificationBadge, Tabs, Button, LoadingSkeleton } from '@/components/ui';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'supplier', label: 'Suppliers' },
  { key: 'buyer', label: 'Buyers' },
  { key: 'pending', label: 'Pending' },
];

export function AdminOrganizationsPage() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    fetchOrganizations().then((o) => {
      setOrgs(o);
      setLoading(false);
    });
  }, []);

  const filtered = orgs.filter((o) => {
    if (tab === 'all') return true;
    if (tab === 'supplier') return o.type === 'supplier';
    if (tab === 'buyer') return o.type === 'buyer';
    if (tab === 'pending') return o.verification === 'pending';
    return true;
  });

  const columns = [
    { key: 'name', header: 'Organization', render: (o: Organization) => <span className="font-medium text-ink-900">{o.name}</span> },
    { key: 'type', header: 'Type', render: (o: Organization) => <span className="text-ink-600 capitalize">{o.type}</span> },
    { key: 'verification', header: 'Verification', render: (o: Organization) => <VerificationBadge status={o.verification} /> },
    { key: 'location', header: 'Location', render: (o: Organization) => <span className="text-ink-600">{o.location}</span> },
    { key: 'materials', header: 'Materials', align: 'right' as const, render: (o: Organization) => <span className="text-ink-600">{o.materialsCount}</span> },
    { key: 'status', header: 'Status', render: (o: Organization) => <span className="text-ink-600 capitalize">{o.status}</span> },
    { key: 'created', header: 'Created', sortable: true, sortValue: (o: Organization) => o.createdAt, render: (o: Organization) => <span className="text-ink-600">{new Date(o.createdAt).toLocaleDateString()}</span> },
    { key: 'actions', header: '', align: 'right' as const, render: (o: Organization) => <Link to={`/app/admin/organizations/${o.id}`}><Button variant="ghost" size="sm" leftIcon={<Eye className="h-3.5 w-3.5" />}>View</Button></Link> },
  ];

  return (
    <div>
      <PageHeader
        title="Organization Management"
        description="Manage all organizations on the Ecosource platform."
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Organizations' }]}
      />

      <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
        <div className="px-5 pt-4">
          <Tabs tabs={statusTabs} active={tab} onChange={setTab} />
        </div>
        {loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <Building2 className="h-10 w-10 text-ink-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-ink-700">No organizations found</p>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(o) => o.id} />
        )}
      </div>
    </div>
  );
}
