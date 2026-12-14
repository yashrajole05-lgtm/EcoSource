import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Eye } from 'lucide-react';
import { fetchOrganizations } from '@/api';
import type { Organization } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, VerificationBadge, Tabs, Button, LoadingSkeleton } from '@/components/ui';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending Review' },
  { key: 'verified', label: 'Verified' },
  { key: 'rejected', label: 'Rejected' },
  { key: 'suspended', label: 'Suspended' },
];

export function AdminVerificationPage() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('pending');

  useEffect(() => {
    fetchOrganizations().then((o) => {
      setOrgs(o);
      setLoading(false);
    });
  }, []);

  const filtered = orgs.filter((o) => o.type === 'supplier' && (tab === 'all' || o.verification === tab));

  const columns = [
    { key: 'name', header: 'Supplier', render: (o: Organization) => <span className="font-medium text-ink-900">{o.name}</span> },
    { key: 'industry', header: 'Industry', render: (o: Organization) => <span className="text-ink-600">{o.industry}</span> },
    { key: 'location', header: 'Location', render: (o: Organization) => <span className="text-ink-600">{o.location}</span> },
    { key: 'certifications', header: 'Certifications', render: (o: Organization) => <span className="text-ink-600">{o.certifications?.length ?? 0}</span> },
    { key: 'submitted', header: 'Submitted', sortable: true, sortValue: (o: Organization) => o.createdAt, render: (o: Organization) => <span className="text-ink-600">{new Date(o.createdAt).toLocaleDateString()}</span> },
    { key: 'verification', header: 'Verification Status', render: (o: Organization) => <VerificationBadge status={o.verification} /> },
    {
      key: 'actions', header: 'Reviewer Action', align: 'right' as const,
      render: (o: Organization) => (
        <Link to={`/app/admin/verification/${o.id}`}>
          <Button size="sm" variant={o.verification === 'pending' ? 'primary' : 'outline'} leftIcon={<Eye className="h-3.5 w-3.5" />}>
            {o.verification === 'pending' ? 'Review' : 'View'}
          </Button>
        </Link>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Supplier Verification"
        description="Review and verify supplier organizations before they join the network."
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Verification' }]}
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
            <ShieldCheck className="h-10 w-10 text-ink-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-ink-700">No suppliers in this status</p>
            <p className="text-sm text-ink-500 mt-1">Organizations pending verification will appear here.</p>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(o) => o.id} />
        )}
      </div>
    </div>
  );
}
