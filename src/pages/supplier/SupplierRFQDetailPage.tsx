import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, Package, MapPin, CreditCard, FileText, Send, Lock } from 'lucide-react';
import { fetchRFQ } from '@/api';
import type { RFQ } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, LoadingSkeleton, NotFoundState, RFQStatusBadge } from '@/components/ui';

export function SupplierRFQDetailPage() {
  const { id } = useParams();
  const [rfq, setRFQ] = useState<RFQ | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRFQ(id!).then((r) => {
      setRFQ(r ?? null);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-4">
        <LoadingSkeleton className="h-8 w-1/3" />
        <LoadingSkeleton className="h-64 w-full" />
      </div>
    );
  }
  if (!rfq) return <NotFoundState />;

  // Security note: suppliers should never see competitor quotations.
  // This page only shows the RFQ details, not other suppliers' quotes.

  return (
    <div>
      <PageHeader
        title={rfq.title}
        description={rfq.description}
        breadcrumb={[{ label: 'Dashboard', to: '/app/supplier/dashboard' }, { label: 'RFQ Inbox', to: '/app/supplier/rfqs' }, { label: rfq.id }]}
        actions={
          <>
            <Link to="/app/supplier/rfqs"><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back</Button></Link>
            {(rfq.status === 'open' || rfq.status === 'responses-received') && (
              <Link to={`/app/supplier/rfqs/${rfq.id}/quote`}><Button leftIcon={<Send className="h-4 w-4" />}>Submit Quote</Button></Link>
            )}
          </>
        }
      />

      {/* Status */}
      <div className="rounded-xl border border-sage-200 bg-white p-4 shadow-soft mb-6 flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50">
          <FileText className="h-5 w-5 text-forest-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-ink-900">{rfq.id}</p>
          <p className="text-xs text-ink-500">Created by {rfq.createdBy}</p>
        </div>
        <RFQStatusBadge status={rfq.status} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          {/* Requested Materials */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h3 className="text-sm font-semibold text-ink-900 flex items-center gap-2"><Package className="h-4 w-4 text-forest-600" /> Requested Materials</h3>
            </div>
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="border-b border-sage-200 bg-sage-50/50">
                    <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Material</th>
                    <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Quantity</th>
                    <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Target Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-100">
                  {rfq.materials.map((m) => (
                    <tr key={m.id} className="table-row-hover">
                      <td className="px-5 py-3 text-sm text-ink-800">{m.materialName}</td>
                      <td className="px-5 py-3 text-sm text-ink-600 text-right tabular-nums">{m.quantity} {m.uom}</td>
                      <td className="px-5 py-3 text-sm text-ink-600 text-right tabular-nums">{m.targetUnitPrice ? `$${m.targetUnitPrice}` : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Delivery & Terms */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-4">Delivery & Terms</h3>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-ink-500 flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Delivery Location</dt>
                <dd className="text-ink-800 font-medium mt-1">{rfq.deliveryLocation ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-ink-500 flex items-center gap-1.5"><CreditCard className="h-4 w-4" /> Payment Terms</dt>
                <dd className="text-ink-800 font-medium mt-1">{rfq.paymentTerms ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Packaging Requirements</dt>
                <dd className="text-ink-800 font-medium mt-1">{rfq.packagingRequirements ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Quality Requirements</dt>
                <dd className="text-ink-800 font-medium mt-1">{rfq.qualityRequirements ?? '—'}</dd>
              </div>
            </dl>
          </div>

          {/* Privacy notice */}
          <div className="rounded-xl border border-sage-200 bg-sage-50 p-4 flex items-start gap-3">
            <Lock className="h-5 w-5 text-ink-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-ink-700">Confidential RFQ</p>
              <p className="text-xs text-ink-500 mt-0.5">This RFQ is shared with you exclusively. Competitor quotations are not visible. Your quotation will be submitted directly to the buyer.</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Buyer Information</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50">
                <Building2 className="h-5 w-5 text-forest-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink-900">{rfq.createdBy}</p>
                <p className="text-xs text-ink-500">{rfq.invitedSupplierNames.length} suppliers invited</p>
              </div>
            </div>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500">Deadline</dt><dd className="text-ink-800 font-medium">{new Date(rfq.deadline).toLocaleDateString()}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Target Delivery</dt><dd className="text-ink-800 font-medium">{rfq.targetDeliveryDate ? new Date(rfq.targetDeliveryDate).toLocaleDateString() : '—'}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Responses</dt><dd className="text-ink-800 font-medium">{rfq.responseCount}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Created</dt><dd className="text-ink-800 font-medium">{new Date(rfq.createdAt).toLocaleDateString()}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
