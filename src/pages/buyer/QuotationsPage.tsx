import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, GitCompare, Eye } from 'lucide-react';
import { fetchQuotations } from '@/api';
import { formatINR } from '@/utils/format';
import type { Quotation, QuotationStatus } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, QuotationStatusBadge, Tabs, Button, LoadingSkeleton, VerificationBadge } from '@/components/ui';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'under-review', label: 'Under Review' },
  { key: 'negotiating', label: 'Negotiating' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'rejected', label: 'Rejected' },
  { key: 'withdrawn', label: 'Withdrawn' },
];

export function QuotationsPage() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    fetchQuotations().then((q) => {
      setQuotations(q);
      setLoading(false);
    });
  }, []);

  const filtered = quotations.filter((q) => tab === 'all' || q.status === tab);

  const columns = [
    { key: 'id', header: 'Quotation ID', render: (q: Quotation) => <span className="font-medium text-ink-900">{q.id}</span> },
    { key: 'supplier', header: 'Supplier', render: (q: Quotation) => (
      <div className="flex items-center gap-2">
        <span className="text-ink-700">{q.supplierName}</span>
        {q.supplierVerified && <VerificationBadge status="verified" />}
      </div>
    ) },
    { key: 'rfq', header: 'RFQ', render: (q: Quotation) => <span className="text-ink-600">{q.rfqId}</span> },
    { key: 'total', header: 'Total', sortable: true, sortValue: (q: Quotation) => q.total, align: 'right' as const, render: (q: Quotation) => <span className="font-medium text-ink-900 tabular-nums">{formatINR(q.total)}</span> },
    { key: 'leadTime', header: 'Lead Time', render: (q: Quotation) => <span className="text-ink-600">{q.leadTime}</span> },
    { key: 'status', header: 'Status', render: (q: Quotation) => <QuotationStatusBadge status={q.status} /> },
    { key: 'received', header: 'Received', sortable: true, sortValue: (q: Quotation) => q.receivedAt, render: (q: Quotation) => <span className="text-ink-600">{new Date(q.receivedAt).toLocaleDateString()}</span> },
    {
      key: 'actions', header: '', align: 'right' as const,
      render: (q: Quotation) => (
        <Link to={`/app/quotations/${q.id}`}>
          <Button variant="ghost" size="sm" leftIcon={<Eye className="h-3.5 w-3.5" />}>Compare</Button>
        </Link>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Quotations"
        description="Review and compare supplier quotations across your RFQs."
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'Quotations' }]}
      />

      <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
        <div className="px-5 pt-4">
          <Tabs tabs={statusTabs.map((t) => ({ ...t, count: t.key === 'all' ? quotations.length : quotations.filter((q) => q.status === t.key).length }))} active={tab} onChange={setTab} />
        </div>
        {loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <FileCheck2 className="h-10 w-10 text-ink-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-ink-700">No quotations in this status</p>
            <p className="text-sm text-ink-500 mt-1">Quotations will appear here once suppliers respond to your RFQs.</p>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(q) => q.id} />
        )}
      </div>
    </div>
  );
}
