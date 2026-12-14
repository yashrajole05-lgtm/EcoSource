import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, Truck, Check, X, Package, CreditCard, MapPin } from 'lucide-react';
import { fetchPurchaseOrder } from '@/api';
import { cancelPOStore, listShipments } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import type { PurchaseOrder } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { POStatusBadge, Button, LoadingSkeleton, NotFoundState, ProgressBar, useToast, ConfirmDialog } from '@/components/ui';
import { ShipmentTimelineCard } from '@/components/shipments/ShipmentTimelineCard';

export function PurchaseOrderDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { notify } = useToast();
  const [po, setPO] = useState<PurchaseOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    fetchPurchaseOrder(id!).then((p) => {
      setPO(p ?? null);
      setLoading(false);
    });
  }, [id]);

  const handleCancel = () => {
    if (!po) return;
    setCancelling(true);
    try {
      const updated = cancelPOStore(po.id, user?.name ?? 'Buyer');
      setPO({ ...updated });
      setCancelOpen(false);
      notify('success', `Purchase order ${po.poNumber} cancelled.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to cancel PO.');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <LoadingSkeleton className="h-8 w-1/3" />
        <LoadingSkeleton className="h-64 w-full" />
      </div>
    );
  }
  if (!po) return <NotFoundState />;

  return (
    <div>
      <PageHeader
        title={po.poNumber}
        description={`Purchase order for ${po.buyerName}`}
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'Purchase Orders', to: '/app/purchase-orders' }, { label: po.poNumber }]}
        actions={
          <>
            <Link to="/app/purchase-orders"><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back</Button></Link>
            {po.status === 'draft' && <Button leftIcon={<Check className="h-4 w-4" />}>Issue PO</Button>}
            {(po.status === 'issued' || po.status === 'supplier-accepted') && (
              <Button variant="danger" leftIcon={<X className="h-4 w-4" />} onClick={() => setCancelOpen(true)}>Cancel PO</Button>
            )}
          </>
        }
      />

      {/* Status banner */}
      <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50">
              <Package className="h-5 w-5 text-forest-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-900">{po.poNumber}</p>
              <p className="text-xs text-ink-500">RFQ: {po.rfqId}</p>
            </div>
          </div>
          <POStatusBadge status={po.status} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Parties */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
              <h3 className="text-xs font-semibold uppercase text-ink-500 mb-3">Supplier</h3>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-forest-600" />
                <p className="text-sm font-semibold text-ink-900">{po.supplierName}</p>
              </div>
            </div>
            <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
              <h3 className="text-xs font-semibold uppercase text-ink-500 mb-3">Buyer</h3>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-forest-600" />
                <p className="text-sm font-semibold text-ink-900">{po.buyerName}</p>
              </div>
            </div>
          </div>

          {/* Line items */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h3 className="text-sm font-semibold text-ink-900">Line Items</h3>
            </div>
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="border-b border-sage-200 bg-sage-50/50">
                    <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Material</th>
                    <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Qty</th>
                    <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Unit Price</th>
                    <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-100">
                  {po.lines.map((line, i) => (
                    <tr key={i} className="table-row-hover">
                      <td className="px-5 py-3 text-sm text-ink-800">{line.materialName}</td>
                      <td className="px-5 py-3 text-sm text-ink-600 text-right tabular-nums">{line.quantity} {line.uom}</td>
                      <td className="px-5 py-3 text-sm text-ink-600 text-right tabular-nums">{formatINR(line.unitPrice)}</td>
                      <td className="px-5 py-3 text-sm font-medium text-ink-900 text-right tabular-nums">{formatINR(line.total)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-sage-200 bg-sage-50/30">
                    <td colSpan={3} className="px-5 py-3 text-sm font-semibold text-ink-700 text-right">Total</td>
                    <td className="px-5 py-3 text-sm font-bold text-ink-900 text-right tabular-nums">{formatINR(po.value)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Fulfillment progress */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-4 flex items-center gap-2"><Truck className="h-4 w-4 text-forest-600" /> Fulfillment Progress</h3>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-ink-600">Overall completion</span>
                <span className="text-sm font-semibold text-ink-900">{po.fulfillmentPercent}%</span>
              </div>
              <ProgressBar value={po.fulfillmentPercent} />
            </div>
            {/* Milestone indicators */}
            <div className="flex items-center justify-between mb-6">
              {[0, 25, 50, 75, 100].map((milestone) => (
                <div key={milestone} className="flex flex-col items-center gap-1.5">
                  <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${po.fulfillmentPercent >= milestone ? 'bg-forest-600 text-white' : 'bg-sage-100 text-ink-400'}`}>
                    {po.fulfillmentPercent >= milestone ? <Check className="h-3.5 w-3.5" /> : milestone}
                  </div>
                  <span className="text-2xs text-ink-400">{milestone}%</span>
                </div>
              ))}
            </div>

            {/* Batch history */}
            {po.batches.length > 0 ? (
              <div>
                <h4 className="text-xs font-semibold uppercase text-ink-500 mb-2">Batch Fulfillment History</h4>
                <div className="space-y-2">
                  {po.batches.map((batch) => (
                    <div key={batch.id} className="flex items-center justify-between rounded-lg border border-sage-200 p-3">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${batch.status === 'delivered' ? 'bg-forest-50' : 'bg-amber-50'}`}>
                          <Truck className={`h-4 w-4 ${batch.status === 'delivered' ? 'text-forest-600' : 'text-amber-600'}`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-ink-900">Batch {batch.batchNumber}</p>
                          <p className="text-xs text-ink-500">{batch.quantity} units · {batch.trackingNumber}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-ink-700 capitalize">{batch.status}</p>
                        {batch.deliveredAt && <p className="text-xs text-ink-500">{new Date(batch.deliveredAt).toLocaleDateString()}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-ink-500">No fulfillment batches dispatched yet.</p>
            )}
          </div>

          {/* Shared Shipment Timeline */}
          {listShipments(user).filter((s) => s.orderId === po.id || s.poNumber === po.poNumber).map((s) => (
            <ShipmentTimelineCard key={s.id} shipment={s} />
          ))}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Contract Terms</h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500 flex items-center gap-1.5"><CreditCard className="h-4 w-4" /> Payment</dt><dd className="text-ink-800 font-medium">{po.paymentTerms ?? '—'}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500 flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Delivery</dt><dd className="text-ink-800 font-medium">{po.deliveryLocation ?? '—'}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Issue Date</dt><dd className="text-ink-800 font-medium">{new Date(po.issueDate).toLocaleDateString()}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Delivery Date</dt><dd className="text-ink-800 font-medium">{new Date(po.deliveryDate).toLocaleDateString()}</dd></div>
              <div className="flex justify-between border-t border-sage-200 pt-2.5"><dt className="text-ink-500 font-medium">Contract Value</dt><dd className="text-ink-900 font-bold">{formatINR(po.value)}</dd></div>
            </dl>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={handleCancel}
        loading={cancelling}
        title="Cancel Purchase Order"
        confirmLabel="Cancel PO"
        destructive
        message={`Cancel purchase order ${po.poNumber}? This will notify the supplier that the order has been cancelled.`}
      />
    </div>
  );
}
