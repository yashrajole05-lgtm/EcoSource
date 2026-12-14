import { useEffect, useState } from 'react';
import { Truck, Plus, Package } from 'lucide-react';
import { fetchPurchaseOrders, dispatchBatch } from '@/api';
import { listShipments } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import type { PurchaseOrder } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, POStatusBadge, Button, LoadingSkeleton, ProgressBar, EmptyState, Modal, Input, useToast } from '@/components/ui';
import { ShipmentTimelineCard } from '@/components/shipments/ShipmentTimelineCard';

export function SupplierFulfillmentPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [pos, setPOs] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [dispatchTarget, setDispatchTarget] = useState<PurchaseOrder | null>(null);
  const [batch, setBatch] = useState({ quantity: 0, trackingNumber: '' });
  const [dispatching, setDispatching] = useState(false);

  useEffect(() => {
    fetchPurchaseOrders().then((p) => {
      setPOs(p);
      setLoading(false);
    });
  }, []);

  const activePOs = pos.filter((p) => p.status === 'supplier-accepted' || p.status === 'fulfilled');

  const handleDispatch = async () => {
    if (!dispatchTarget || batch.quantity <= 0) return;
    setDispatching(true);
    await dispatchBatch(dispatchTarget.id, batch);
    setDispatching(false);
    setDispatchTarget(null);
    setBatch({ quantity: 0, trackingNumber: '' });
    notify('success', `Batch dispatched for ${dispatchTarget.poNumber}.`);
  };

  const columns = [
    { key: 'poNumber', header: 'PO Number', render: (p: PurchaseOrder) => <span className="font-medium text-ink-900">{p.poNumber}</span> },
    { key: 'material', header: 'Material', render: (p: PurchaseOrder) => <span className="text-ink-700">{p.lines[0]?.materialName ?? '—'}</span> },
    { key: 'ordered', header: 'Ordered Qty', align: 'right' as const, render: (p: PurchaseOrder) => <span className="text-ink-600 tabular-nums">{p.lines.reduce((s, l) => s + l.quantity, 0)}</span> },
    { key: 'fulfilled', header: 'Fulfilled Qty', align: 'right' as const, render: (p: PurchaseOrder) => <span className="text-ink-600 tabular-nums">{p.batches.reduce((s, b) => s + b.quantity, 0)}</span> },
    { key: 'remaining', header: 'Remaining', align: 'right' as const, render: (p: PurchaseOrder) => <span className="text-ink-600 tabular-nums">{p.lines.reduce((s, l) => s + l.quantity, 0) - p.batches.reduce((s, b) => s + b.quantity, 0)}</span> },
    { key: 'deliveryDate', header: 'Delivery Date', render: (p: PurchaseOrder) => <span className="text-ink-600">{new Date(p.deliveryDate).toLocaleDateString()}</span> },
    { key: 'progress', header: 'Fulfillment', render: (p: PurchaseOrder) => <ProgressBar value={p.fulfillmentPercent} size="sm" showLabel className="w-24" /> },
    { key: 'status', header: 'Status', render: (p: PurchaseOrder) => <POStatusBadge status={p.status} /> },
    {
      key: 'actions', header: '', align: 'right' as const,
      render: (p: PurchaseOrder) => (
        <Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => setDispatchTarget(p)} disabled={p.fulfillmentPercent >= 100}>
          Dispatch Batch
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Fulfillment Tracking"
        description="Dispatch fulfillment batches and track delivery progress for accepted purchase orders."
        breadcrumb={[{ label: 'Dashboard', to: '/app/supplier/dashboard' }, { label: 'Fulfillment' }]}
      />

      {loading ? (
        <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-10 w-full" />)}
        </div>
      ) : activePOs.length === 0 ? (
        <div className="rounded-xl border border-sage-200 bg-white">
          <EmptyState icon={Truck} title="No active fulfillment" description="Accepted purchase orders will appear here for fulfillment management." />
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft mb-6">
            <DataTable columns={columns} data={activePOs} rowKey={(p) => p.id} />
          </div>

          {/* Batch history */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h3 className="text-sm font-semibold text-ink-900 flex items-center gap-2"><Package className="h-4 w-4 text-forest-600" /> Fulfillment History</h3>
            </div>
            <div className="divide-y divide-sage-100">
              {pos.filter((p) => p.batches.length > 0).length === 0 ? (
                <p className="px-5 py-8 text-sm text-ink-500 text-center">No batches dispatched yet.</p>
              ) : (
                pos.filter((p) => p.batches.length > 0).flatMap((p) => p.batches.map((b) => (
                  <div key={b.id} className="px-5 py-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${b.status === 'delivered' ? 'bg-forest-50' : 'bg-amber-50'}`}>
                        <Truck className={`h-4 w-4 ${b.status === 'delivered' ? 'text-forest-600' : 'text-amber-600'}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink-900">{p.poNumber} · Batch {b.batchNumber}</p>
                        <p className="text-xs text-ink-500">{b.quantity} units · {b.trackingNumber ?? 'No tracking'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-ink-700 capitalize">{b.status}</p>
                      {b.dispatchedAt && <p className="text-xs text-ink-500">Dispatched: {new Date(b.dispatchedAt).toLocaleDateString()}</p>}
                    </div>
                  </div>
                )))
              )}
            </div>
          </div>

          {/* Linked Shipments & Timeline */}
          {listShipments(user).length > 0 && (
            <div className="mt-6 space-y-4">
              <h3 className="text-sm font-semibold text-ink-900">Logistics & Delivery Timeline</h3>
              {listShipments(user).map((s) => (
                <ShipmentTimelineCard key={s.id} shipment={s} />
              ))}
            </div>
          )}
        </>
      )}

      {/* Dispatch modal */}
      <Modal
        open={!!dispatchTarget}
        onClose={() => setDispatchTarget(null)}
        title="Dispatch Fulfillment Batch"
        description={`Record a new batch for ${dispatchTarget?.poNumber}`}
        size="sm"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setDispatchTarget(null)}>Cancel</Button>
            <Button size="sm" loading={dispatching} onClick={handleDispatch} disabled={batch.quantity <= 0}>Record Fulfillment</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Batch Quantity" type="number" value={batch.quantity || ''} onChange={(e) => setBatch({ ...batch, quantity: Number(e.target.value) })} placeholder="250" />
          <Input label="Tracking Number" value={batch.trackingNumber} onChange={(e) => setBatch({ ...batch, trackingNumber: e.target.value })} placeholder="TRK-123456" />
        </div>
      </Modal>
    </div>
  );
}
