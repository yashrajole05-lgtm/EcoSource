import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Eye, Send } from 'lucide-react';
import { fetchRFQs } from '@/api';
import type { RFQ, RFQStatus } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, RFQStatusBadge, Tabs, Button, LoadingSkeleton } from '@/components/ui';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'open', label: 'Open' },
  { key: 'responses-received', label: 'Responses Received' },
  { key: 'awarded', label: 'Awarded' },
  { key: 'cancelled', label: 'Cancelled' },
];

export function SupplierRFQListPage() {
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
    { key: 'buyer', header: 'Buyer', render: (r: RFQ) => <span className="text-ink-700">{r.createdBy}</span> },
    { key: 'material', header: 'Material', render: (r: RFQ) => <span className="text-ink-600">{r.materials[0]?.materialName ?? '—'}</span> },
    { key: 'quantity', header: 'Quantity', render: (r: RFQ) => <span className="text-ink-600">{r.materials[0]?.quantity ?? 0} {r.materials[0]?.uom ?? ''}</span> },
    { key: 'deadline', header: 'Deadline', sortable: true, sortValue: (r: RFQ) => r.deadline, render: (r: RFQ) => <span className="text-ink-600">{new Date(r.deadline).toLocaleDateString()}</span> },
    { key: 'delivery', header: 'Delivery Date', render: (r: RFQ) => <span className="text-ink-600">{r.targetDeliveryDate ? new Date(r.targetDeliveryDate).toLocaleDateString() : '—'}</span> },
    { key: 'status', header: 'Status', render: (r: RFQ) => <RFQStatusBadge status={r.status} /> },
    {
      key: 'actions', header: '', align: 'right' as const,
      render: (r: RFQ) => (
        <div className="flex items-center justify-end gap-2">
          <Link to={`/app/supplier/rfqs/${r.id}`}><Button variant="ghost" size="sm" leftIcon={<Eye className="h-3.5 w-3.5" />}>View RFQ</Button></Link>
          {(r.status === 'open' || r.status === 'responses-received') && (
            <Link to={`/app/supplier/rfqs/${r.id}/quote`}><Button size="sm" leftIcon={<Send className="h-3.5 w-3.5" />}>Submit Quote</Button></Link>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="RFQ Inbox"
        description="Review incoming RFQs from enterprise buyers and submit quotations."
        breadcrumb={[{ label: 'Dashboard', to: '/app/supplier/dashboard' }, { label: 'RFQ Inbox' }]}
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
            <p className="text-sm text-ink-500 mt-1">Incoming RFQs from buyers will appear here.</p>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(r) => r.id} />
        )}
      </div>
    </div>
  );
}
