import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, MoreHorizontal, Eye, Pencil, X, Send, GitCompare } from 'lucide-react';
import { fetchRFQs } from '@/api';
import type { RFQ, RFQStatus } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, RFQStatusBadge, Button, Tabs, LoadingSkeleton, Dropdown, DropdownItem } from '@/components/ui';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'draft', label: 'Draft' },
  { key: 'open', label: 'Open' },
  { key: 'responses-received', label: 'Responses Received' },
  { key: 'awarded', label: 'Awarded' },
  { key: 'cancelled', label: 'Cancelled' },
];

export function RFQListPage() {
  const [rfqs, setRFQs] = useState<RFQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    fetchRFQs().then((r) => {
      setRFQs(r);
      setLoading(false);
    });
  }, []);

  const filtered = rfqs.filter((r) => tab === 'all' || r.status === tab);

  const columns = [
    { key: 'id', header: 'RFQ ID', render: (r: RFQ) => <span className="font-medium text-ink-900">{r.id}</span> },
    { key: 'title', header: 'Title', render: (r: RFQ) => <span className="text-ink-700">{r.title}</span> },
    { key: 'materials', header: 'Materials', render: (r: RFQ) => <span className="text-ink-600">{r.materials.length}</span> },
    { key: 'suppliers', header: 'Suppliers', render: (r: RFQ) => <span className="text-ink-600">{r.invitedSupplierNames.length}</span> },
    { key: 'deadline', header: 'Deadline', sortable: true, sortValue: (r: RFQ) => r.deadline, render: (r: RFQ) => <span className="text-ink-600">{new Date(r.deadline).toLocaleDateString()}</span> },
    { key: 'responses', header: 'Responses', render: (r: RFQ) => <span className="text-ink-600">{r.responseCount}</span> },
    { key: 'status', header: 'Status', render: (r: RFQ) => <RFQStatusBadge status={r.status} /> },
    {
      key: 'actions',
      header: '',
      align: 'right' as const,
      render: (r: RFQ) => (
        <div className="flex items-center justify-end gap-1">
          {r.status === 'responses-received' && (
            <Link to={`/app/quotations?rfq=${r.id}`}>
              <Button variant="ghost" size="sm" leftIcon={<GitCompare className="h-3.5 w-3.5" />}>Compare</Button>
            </Link>
          )}
          <Dropdown
            trigger={<button className="rounded-md p-1.5 text-ink-500 hover:bg-sage-100 transition-colors"><MoreHorizontal className="h-4 w-4" /></button>}
          >
            {({ close }) => (
              <>
                <DropdownItem icon={<Eye className="h-4 w-4" />} onClick={close}>View</DropdownItem>
                {r.status === 'draft' && <DropdownItem icon={<Pencil className="h-4 w-4" />} onClick={close}>Edit</DropdownItem>}
                {r.status === 'draft' && <DropdownItem icon={<Send className="h-4 w-4" />} onClick={close}>Publish & Send</DropdownItem>}
                {(r.status === 'open' || r.status === 'responses-received') && <DropdownItem destructive icon={<X className="h-4 w-4" />} onClick={close}>Cancel</DropdownItem>}
              </>
            )}
          </Dropdown>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="RFQ Management"
        description="Manage your Request for Quotation pipeline from draft to award."
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'RFQs' }]}
        actions={<Link to="/app/rfqs/new"><Button leftIcon={<Plus className="h-4 w-4" />}>Create RFQ</Button></Link>}
      />

      <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
        <div className="px-5 pt-4">
          <Tabs tabs={statusTabs.map((t) => ({ ...t, count: t.key === 'all' ? rfqs.length : rfqs.filter((r) => r.status === t.key).length }))} active={tab} onChange={setTab} />
        </div>
        {loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FileText className="h-10 w-10 text-ink-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-ink-700">No RFQs in this status</p>
            <p className="text-sm text-ink-500 mt-1">Create a new RFQ to get started.</p>
            <Link to="/app/rfqs/new" className="mt-4 inline-block"><Button size="sm" leftIcon={<Plus className="h-4 w-4" />}>Create RFQ</Button></Link>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(r) => r.id} initialSort={{ key: 'deadline', dir: 'asc' }} />
        )}
      </div>
    </div>
  );
}
