import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, FileCheck2, ShoppingBag, PackageCheck, ShieldCheck,
  Plus, ArrowRight, MessagesSquare, AlertCircle, Package, IndianRupee,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { fetchRFQs, fetchQuotations, fetchPurchaseOrders } from '@/api';
import { getSupplier, listPayments, listShipments, listSupplierMaterials } from '@/data/store';
import { supplierActivity, supplierAttention } from '@/mock';
import { formatINR } from '@/utils/format';
import type { RFQ, Quotation, PurchaseOrder } from '@/types';
import { Stat, RFQStatusBadge, QuotationStatusBadge, POStatusBadge, Timeline, Button, VerificationBadge, ProgressBar } from '@/components/ui';

const priorityStyles: Record<string, string> = {
  high: 'border-l-red-400',
  medium: 'border-l-amber-400',
  low: 'border-l-sage-300',
};
const attentionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'negotiation-response': MessagesSquare,
  'po-acceptance': PackageCheck,
  'rfq-incoming': FileText,
};

export function SupplierDashboard() {
  const { user } = useAuth();
  const [rfqs, setRFQs] = useState<RFQ[]>([]);
  const [quotes, setQuotes] = useState<Quotation[]>([]);
  const [pos, setPOs] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchRFQs(), fetchQuotations(), fetchPurchaseOrders()]).then(([r, q, p]) => {
      setRFQs(r);
      setQuotes(q);
      setPOs(p);
      setLoading(false);
    });
  }, []);

  const org = user?.organizationId ? getSupplier(user.organizationId) : undefined;
  const verificationStatus = org?.verification ?? 'pending';
  const myProducts = listSupplierMaterials(user?.organizationId ?? '');
  const activeProducts = myProducts.filter((m) => m.listingStatus !== 'inactive' && m.listingStatus !== 'draft').length;
  const shipments = listShipments(user);
  const payments = listPayments(user);
  const settledRevenue = payments.filter((p) => p.status === 'successful').reduce((s, p) => s + p.amount, 0);

  const incomingRFQs = rfqs.filter((r) => r.status === 'open').length;
  const activeQuotes = quotes.filter((q) => q.status === 'submitted' || q.status === 'under-review' || q.status === 'negotiating').length;
  const acceptedQuotes = quotes.filter((q) => q.status === 'accepted').length;
  const acceptedOrders = pos.filter((p) => p.status === 'supplier-accepted' || p.status === 'fulfilled').length;
  const pendingPOAcceptance = pos.filter((p) => p.status === 'issued').length;
  const activeFulfillment = pos.filter((p) => p.fulfillmentPercent > 0 && p.fulfillmentPercent < 100).length;

  const winRate = quotes.length ? Math.round((acceptedQuotes / quotes.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Command Header */}
      <section className="bg-blueprint-iso relative overflow-hidden rounded-2xl p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 font-semibold text-[#F2B57F]">
                Supplier Operations Hub
              </span>
              <VerificationBadge status={verificationStatus} />
            </div>
            <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              Welcome, {user?.name?.split(' ')[0] ?? 'there'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-forest-100/90">
              {user?.organizationName ?? 'Supplier Organization'} · {activeProducts} active catalog listing(s), {incomingRFQs} open RFQ(s), and {shipments.length} linked dispatch(es).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/app/supplier/products">
              <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
                My Products ({myProducts.length})
              </Button>
            </Link>
            <Link to="/app/supplier/products/new">
              <Button leftIcon={<Plus className="h-4 w-4" />} className="bg-[#E77817] text-white hover:bg-[#cf6710]">
                Add Product
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Verification banner if pending */}
      {verificationStatus !== 'verified' && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100">
            <ShieldCheck className="h-5 w-5 text-amber-700" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-950">Supplier verification is {verificationStatus}</p>
            <p className="text-xs text-amber-800">Admin reviews GST and business documents before awarding the verified badge.</p>
          </div>
          <VerificationBadge status={verificationStatus} />
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Stat label="Incoming RFQs" value={loading ? null : incomingRFQs} hint={`${rfqs.length} total`} icon={FileText} loading={loading} />
        <Stat label="Active Quotations" value={loading ? null : activeQuotes} hint={`${winRate}% win rate`} icon={FileCheck2} loading={loading} />
        <Stat label="Accepted Orders" value={loading ? null : acceptedOrders} hint={`${pendingPOAcceptance} awaiting accept`} icon={ShoppingBag} loading={loading} />
        <Stat label="Catalog Listings" value={myProducts.length} hint={`${activeProducts} active`} icon={Package} />
        <Stat label="Settled Receipts" value={formatINR(settledRevenue)} hint={`${activeFulfillment} fulfilling`} icon={IndianRupee} />
      </div>

      {/* Catalog & Quote Telemetry Strip */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-sage-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-ink-900">Catalog & Quotation Conversion</h2>
            <Link to="/app/supplier/quotations" className="text-xs font-semibold text-forest-700">Pipeline →</Link>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-ink-600">Active catalog coverage</span>
                <span className="font-semibold text-ink-900">{activeProducts} / {myProducts.length || 1}</span>
              </div>
              <ProgressBar value={myProducts.length ? Math.round((activeProducts / myProducts.length) * 100) : 0} />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-ink-600">Quotation acceptance rate</span>
                <span className="font-semibold text-ink-900">{winRate}%</span>
              </div>
              <ProgressBar value={winRate} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-sage-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-ink-900">Fulfillment & Dispatch Health</h2>
            <Link to="/app/supplier/fulfillment" className="text-xs font-semibold text-forest-700">Fulfillment →</Link>
          </div>
          {pos.length === 0 ? (
            <p className="text-sm text-ink-500">No purchase orders assigned yet.</p>
          ) : (
            <div className="space-y-3">
              {pos.slice(0, 3).map((p) => (
                <div key={p.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-ink-800">{p.poNumber} · {p.buyerName}</span>
                    <span className="font-semibold text-ink-900">{p.fulfillmentPercent}%</span>
                  </div>
                  <ProgressBar value={p.fulfillmentPercent} size="sm" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RFQ Inbox + Attention */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-sage-200 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-sage-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink-900">RFQ Inbox</h2>
            <Link to="/app/supplier/rfqs" className="text-xs font-medium text-forest-700 hover:text-forest-800">View all</Link>
          </div>
          <div className="divide-y divide-sage-100">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <div key={i} className="px-5 py-4"><div className="skeleton h-5 w-full" /></div>)
            ) : (
              rfqs.filter((r) => r.status === 'open' || r.status === 'responses-received').slice(0, 4).map((rfq) => (
                <Link key={rfq.id} to={`/app/supplier/rfqs/${rfq.id}`} className="block px-5 py-3.5 table-row-hover transition-colors">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-900 truncate">{rfq.title}</p>
                      <p className="text-xs text-ink-500 mt-0.5">{rfq.id} · {rfq.materials.length} material(s) · Deadline: {new Date(rfq.deadline).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <RFQStatusBadge status={rfq.status} />
                      <Button size="sm" variant="outline">Quote</Button>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft">
          <div className="border-b border-sage-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink-900">Attention Required</h2>
          </div>
          <div className="divide-y divide-sage-100">
            {supplierAttention.map((item) => {
              const Icon = attentionIcons[item.kind] ?? AlertCircle;
              return (
                <Link key={item.id} to={item.link} className="block px-5 py-3.5 table-row-hover transition-colors">
                  <div className={`border-l-2 pl-3 ${priorityStyles[item.priority]}`}>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-ink-400 shrink-0" />
                      <p className="text-sm font-medium text-ink-800">{item.title}</p>
                    </div>
                    <p className="text-xs text-ink-500 mt-1 ml-6">{item.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quotation Pipeline + Purchase Orders */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-sage-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink-900">Quotation Pipeline</h2>
            <Link to="/app/supplier/quotations" className="text-xs font-medium text-forest-700 hover:text-forest-800">View all</Link>
          </div>
          <div className="divide-y divide-sage-100">
            {quotes.slice(0, 4).map((q) => (
              <Link key={q.id} to="/app/supplier/quotations" className="block px-5 py-3.5 table-row-hover transition-colors">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink-900 truncate">{q.id}</p>
                    <p className="text-xs text-ink-500 mt-0.5">{q.rfqId} · {formatINR(q.total)}</p>
                  </div>
                  <QuotationStatusBadge status={q.status} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-sage-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink-900">Purchase Orders</h2>
            <Link to="/app/supplier/orders" className="text-xs font-medium text-forest-700 hover:text-forest-800">View all</Link>
          </div>
          <div className="divide-y divide-sage-100">
            {pos.slice(0, 4).map((p) => (
              <Link key={p.id} to="/app/supplier/orders" className="block px-5 py-3.5 table-row-hover transition-colors">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink-900 truncate">{p.poNumber}</p>
                    <p className="text-xs text-ink-500 mt-0.5">{p.buyerName} · {formatINR(p.value)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar value={p.fulfillmentPercent} size="sm" className="w-20" />
                    <POStatusBadge status={p.status} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Activity + Shipments Link */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft p-5">
          <h2 className="text-sm font-semibold text-ink-900 mb-4">Recent Activity</h2>
          <Timeline events={supplierActivity} />
        </div>
        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-ink-900 mb-3">Linked Shipments ({shipments.length})</h2>
            <div className="space-y-2.5">
              {shipments.slice(0, 3).map((s) => (
                <Link key={s.id} to={`/app/shipments/${s.id}`} className="flex items-center justify-between rounded-xl border border-sage-100 bg-sage-50/50 px-3.5 py-2.5 text-sm hover:border-forest-300">
                  <div>
                    <p className="font-semibold text-ink-900">{s.trackingNumber}</p>
                    <p className="text-xs text-ink-500">{s.pickupLocation} → {s.destination}</p>
                  </div>
                  <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-xs font-medium capitalize text-forest-800">{s.status.replace('-', ' ')}</span>
                </Link>
              ))}
            </div>
          </div>
          <Link to="/app/shipments" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-800">
            View all shipments & timelines <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
