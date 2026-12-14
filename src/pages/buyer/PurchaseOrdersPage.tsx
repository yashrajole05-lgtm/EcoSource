import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye } from 'lucide-react';
import { fetchPurchaseOrders } from '@/api';
import { formatINR } from '@/utils/format';
import type { PurchaseOrder, POStatus } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, POStatusBadge, Tabs, Button, LoadingSkeleton, ProgressBar } from '@/components/ui';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'draft', label: 'Draft' },
  { key: 'issued', label: 'Issued' },
  { key: 'supplier-accepted', label: 'Accepted' },
  { key: 'supplier-rejected', label: 'Rejected' },
  { key: 'fulfilled', label: 'Fulfilled' },
  { key: 'cancelled', label: 'Cancelled' },
];

export function PurchaseOrdersPage() {
  const [pos, setPOs] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    fetchPurchaseOrders().then((p) => {
      setPOs(p);
      setLoading(false);
    });
  }, []);

  const filtered = pos.filter((p) => tab === 'all' || p.status === tab);

  const columns = [
    { key: 'poNumber', header: 'PO Number', render: (p: PurchaseOrder) => <span className="font-medium text-ink-900">{p.poNumber}</span> },
    { key: 'supplier', header: 'Supplier', render: (p: PurchaseOrder) => <span className="text-ink-700">{p.supplierName}</span> },
    { key: 'rfq', header: 'RFQ', render: (p: PurchaseOrder) => <span className="text-ink-600">{p.rfqId}</span> },
    { key: 'value', header: 'Value', sortable: true, sortValue: (p: PurchaseOrder) => p.value, align: 'right' as const, render: (p: PurchaseOrder) => <span className="font-medium tabular-nums text-ink-900">{formatINR(p.value)}</span> },
    { key: 'issueDate', header: 'Issue Date', sortable: true, sortValue: (p: PurchaseOrder) => p.issueDate, render: (p: PurchaseOrder) => <span className="text-ink-600">{new Date(p.issueDate).toLocaleDateString()}</span> },
    { key: 'deliveryDate', header: 'Delivery Date', render: (p: PurchaseOrder) => <span className="text-ink-600">{new Date(p.deliveryDate).toLocaleDateString()}</span> },
    { key: 'fulfillment', header: 'Fulfillment', render: (p: PurchaseOrder) => <ProgressBar value={p.fulfillmentPercent} size="sm" showLabel className="w-24" /> },
    { key: 'status', header: 'Status', render: (p: PurchaseOrder) => <POStatusBadge status={p.status} /> },
    { key: 'actions', header: '', align: 'right' as const, render: (p: PurchaseOrder) => <Link to={`/app/purchase-orders/${p.id}`}><Button variant="ghost" size="sm" leftIcon={<Eye className="h-3.5 w-3.5" />}>View</Button></Link> },
  ];

  return (
    <div>
      <PageHeader
        title="Purchase Orders"
        description="Manage procurement contracts from issuance to fulfillment."
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'Purchase Orders' }]}
      />

      <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
        <div className="px-5 pt-4">
          <Tabs tabs={statusTabs.map((t) => ({ ...t, count: t.key === 'all' ? pos.length : pos.filter((p) => p.status === t.key).length }))} active={tab} onChange={setTab} />
        </div>
        {loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <ShoppingBag className="h-10 w-10 text-ink-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-ink-700">No purchase orders in this status</p>
            <p className="text-sm text-ink-500 mt-1">Purchase orders are generated when you award a quotation.</p>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(p) => p.id} />
        )}
      </div>
    </div>
  );
}
