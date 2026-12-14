import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check, X, Eye } from 'lucide-react';
import { fetchPurchaseOrders, acceptPO, rejectPO } from '@/api';
import { formatINR } from '@/utils/format';
import type { PurchaseOrder } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, POStatusBadge, Tabs, Button, LoadingSkeleton, useToast, ConfirmDialog, Modal, Textarea } from '@/components/ui';

const statusTabs: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'issued', label: 'Pending Acceptance' },
  { key: 'supplier-accepted', label: 'Accepted' },
  { key: 'supplier-rejected', label: 'Rejected' },
  { key: 'fulfilled', label: 'Fulfilled' },
  { key: 'cancelled', label: 'Cancelled' },
];

export function SupplierOrdersPage() {
  const { notify } = useToast();
  const [pos, setPOs] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');
  const [rejectTarget, setRejectTarget] = useState<PurchaseOrder | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [rejecting, setRejecting] = useState(false);
  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    fetchPurchaseOrders().then((p) => {
      setPOs(p);
      setLoading(false);
    });
  }, []);

  const filtered = pos.filter((p) => tab === 'all' || p.status === tab);

  const handleAccept = async (po: PurchaseOrder) => {
    setAccepting(true);
    await acceptPO(po.id);
    setAccepting(false);
    notify('success', `Purchase order ${po.poNumber} accepted.`);
    setPOs(pos.map((p) => p.id === po.id ? { ...p, status: 'supplier-accepted' } : p));
  };

  const handleReject = async () => {
    if (!rejectTarget || !rejectReason.trim()) return;
    setRejecting(true);
    await rejectPO(rejectTarget.id, rejectReason);
    setRejecting(false);
    setRejectTarget(null);
    setRejectReason('');
    notify('success', `Purchase order ${rejectTarget.poNumber} rejected.`);
    setPOs(pos.map((p) => p.id === rejectTarget.id ? { ...p, status: 'supplier-rejected' } : p));
  };

  const columns = [
    { key: 'poNumber', header: 'PO Number', render: (p: PurchaseOrder) => <span className="font-medium text-ink-900">{p.poNumber}</span> },
    { key: 'buyer', header: 'Buyer', render: (p: PurchaseOrder) => <span className="text-ink-700">{p.buyerName}</span> },
    { key: 'rfq', header: 'RFQ', render: (p: PurchaseOrder) => <span className="text-ink-600">{p.rfqId}</span> },
    { key: 'value', header: 'Value', sortable: true, sortValue: (p: PurchaseOrder) => p.value, align: 'right' as const, render: (p: PurchaseOrder) => <span className="font-medium tabular-nums text-ink-900">{formatINR(p.value)}</span> },
    { key: 'issueDate', header: 'Issue Date', render: (p: PurchaseOrder) => <span className="text-ink-600">{new Date(p.issueDate).toLocaleDateString()}</span> },
    { key: 'deliveryDate', header: 'Delivery Date', render: (p: PurchaseOrder) => <span className="text-ink-600">{new Date(p.deliveryDate).toLocaleDateString()}</span> },
    { key: 'status', header: 'Status', render: (p: PurchaseOrder) => <POStatusBadge status={p.status} /> },
    {
      key: 'actions', header: '', align: 'right' as const,
      render: (p: PurchaseOrder) => (
        <div className="flex items-center justify-end gap-2">
          {p.status === 'issued' && (
            <>
              <Button size="sm" leftIcon={<Check className="h-3.5 w-3.5" />} loading={accepting} onClick={() => handleAccept(p)}>Accept</Button>
              <Button size="sm" variant="danger" leftIcon={<X className="h-3.5 w-3.5" />} onClick={() => setRejectTarget(p)}>Reject</Button>
            </>
          )}
          {(p.status === 'supplier-accepted' || p.status === 'fulfilled') && (
            <Link to="/app/supplier/fulfillment"><Button variant="ghost" size="sm" leftIcon={<Eye className="h-3.5 w-3.5" />}>Fulfillment</Button></Link>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Purchase Orders"
        description="Review and accept incoming purchase orders from buyers."
        breadcrumb={[{ label: 'Dashboard', to: '/app/supplier/dashboard' }, { label: 'Purchase Orders' }]}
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
            <p className="text-sm text-ink-500 mt-1">Purchase orders from buyers will appear here once quotations are awarded.</p>
          </div>
        ) : (
          <DataTable columns={columns} data={filtered} rowKey={(p) => p.id} />
        )}
      </div>

      {/* Reject modal */}
      <Modal
        open={!!rejectTarget}
        onClose={() => setRejectTarget(null)}
        title="Reject Purchase Order"
        description={`Reject ${rejectTarget?.poNumber} from ${rejectTarget?.buyerName}`}
        size="sm"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setRejectTarget(null)}>Cancel</Button>
            <Button variant="danger" size="sm" loading={rejecting} onClick={handleReject} disabled={!rejectReason.trim()}>Reject PO</Button>
          </>
        }
      >
        <Textarea label="Reason for rejection" rows={4} value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} placeholder="Explain why you're rejecting this purchase order..." required />
      </Modal>
    </div>
  );
}
