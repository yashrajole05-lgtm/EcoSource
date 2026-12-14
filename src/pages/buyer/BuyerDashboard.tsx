import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, ShoppingBag, DollarSign, FileCheck2, Plus, Store, Building2, FileCheck,
  AlertCircle, Clock, MessagesSquare, PackageCheck, Truck, Flame, Receipt, ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { fetchRFQs, fetchPurchaseOrders, fetchQuotations } from '@/api';
import { listBiogasRequests, listPayments, listShipments } from '@/data/store';
import { buyerActivity, buyerAttention } from '@/mock';
import { formatINR } from '@/utils/format';
import type { RFQ, PurchaseOrder, Quotation } from '@/types';
import { Stat, RFQStatusBadge, POStatusBadge, Timeline, Button, ProgressBar } from '@/components/ui';
import { ShipmentTimelineCard } from '@/components/shipments/ShipmentTimelineCard';

const priorityStyles: Record<string, string> = {
  high: 'border-l-red-400',
  medium: 'border-l-amber-400',
  low: 'border-l-sage-300',
};
const attentionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'rfq-deadline': Clock,
  'quotation-received': FileCheck2,
  'po-pending': PackageCheck,
  'fulfillment-delayed': Truck,
  'negotiation-response': MessagesSquare,
  'rfq-incoming': FileText,
  'po-acceptance': PackageCheck,
  'verification-pending': AlertCircle,
};

export function BuyerDashboard() {
  const { user } = useAuth();
  const [rfqs, setRFQs] = useState<RFQ[]>([]);
  const [pos, setPOs] = useState<PurchaseOrder[]>([]);
  const [quotes, setQuotes] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchRFQs(), fetchPurchaseOrders(), fetchQuotations()]).then(([r, p, q]) => {
      setRFQs(r);
      setPOs(p);
      setQuotes(q);
      setLoading(false);
    });
  }, []);

  const payments = listPayments(user);
  const shipments = listShipments(user);
  const biogasReqs = listBiogasRequests(user);

  const activeRFQs = rfqs.filter((r) => r.status === 'open' || r.status === 'responses-received').length;
  const openPOs = pos.filter((p) => p.status !== 'fulfilled' && p.status !== 'cancelled').length;
  const pendingResponses = quotes.filter((q) => q.status === 'submitted' || q.status === 'under-review' || q.status === 'negotiating').length;
  const contractedSpend = pos.reduce((sum, p) => sum + p.value, 0);

  const paidAmount = payments.filter((p) => p.status === 'successful').reduce((s, p) => s + p.amount, 0);
  const pendingAmount = payments.filter((p) => p.status === 'pending').reduce((s, p) => s + p.amount, 0);
  const paymentTotal = paidAmount + pendingAmount || 1;
  const paidPercent = Math.round((paidAmount / paymentTotal) * 100);

  const activeShipment = shipments.find((s) => s.status !== 'delivered' && s.status !== 'cancelled') ?? shipments[0];

  const funnelSteps = [
    { label: 'RFQs', count: rfqs.length, color: 'bg-forest-600' },
    { label: 'Quotations', count: quotes.length, color: 'bg-teal-500' },
    { label: 'Purchase Orders', count: pos.length, color: 'bg-[#E77817]' },
    { label: 'Delivered Shipments', count: shipments.filter((s) => s.status === 'delivered').length, color: 'bg-forest-800' },
  ];
  const maxFunnel = Math.max(...funnelSteps.map((f) => f.count), 1);

  return (
    <div className="space-y-6">
      {/* Command Header */}
      <section className="bg-blueprint-iso relative overflow-hidden rounded-2xl p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 font-semibold text-[#F2B57F]">
                Buyer Command Center
              </span>
              <span className="text-forest-200">{user?.organizationName ?? 'EcoSource Buyer'}</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              Welcome back, {user?.name?.split(' ')[0] ?? 'there'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-forest-100/90">
              {activeRFQs} active RFQ(s), {pendingResponses} quotation(s) under review, {shipments.length} tracked shipment(s), and {biogasReqs.length} biogas project(s).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/app/marketplace">
              <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
                Browse Marketplace
              </Button>
            </Link>
            <Link to="/app/rfqs/new">
              <Button leftIcon={<Plus className="h-4 w-4" />} className="bg-[#E77817] text-white hover:bg-[#cf6710]">
                Create RFQ
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Active RFQs" value={loading ? null : activeRFQs} hint={`${rfqs.length} total RFQs`} icon={FileText} loading={loading} />
        <Stat label="Open Purchase Orders" value={loading ? null : openPOs} hint={`${pos.length} total orders`} icon={ShoppingBag} loading={loading} />
        <Stat label="Contracted Spend" value={loading ? null : formatINR(contractedSpend)} hint={`Pending pay ${formatINR(pendingAmount)}`} icon={DollarSign} loading={loading} />
        <Stat label="Quotes to Review" value={loading ? null : pendingResponses} hint={`${shipments.length} shipments · ${biogasReqs.length} biogas`} icon={FileCheck2} loading={loading} />
      </div>

      {/* Procurement Funnel + Financial Settlement Telemetry */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-sage-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-ink-900">Procurement Lifecycle Funnel</h2>
              <p className="text-xs text-ink-500">Live volume across RFQs, quotes, orders and deliveries</p>
            </div>
            <Link to="/app/rfqs" className="text-xs font-semibold text-forest-700 hover:text-forest-800">Manage RFQs →</Link>
          </div>
          <div className="space-y-3">
            {funnelSteps.map((step) => (
              <div key={step.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-ink-700">{step.label}</span>
                  <span className="font-semibold tabular-nums text-ink-900">{step.count}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-sage-100">
                  <div
                    className={`h-full rounded-full ${step.color} transition-all duration-500`}
                    style={{ width: `${Math.max(8, Math.round((step.count / maxFunnel) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-sage-200 bg-white p-5 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-ink-900">INR Invoice Settlement</h2>
              <Link to="/app/payments" className="text-xs font-semibold text-forest-700 hover:text-forest-800">Invoices →</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl bg-forest-50 p-3">
                <p className="text-xs text-forest-700">Paid</p>
                <p className="mt-1 font-display text-lg font-semibold text-forest-900">{formatINR(paidAmount)}</p>
              </div>
              <div className="rounded-xl bg-[#FDEEE3] p-3">
                <p className="text-xs text-[#A9560F]">Pending</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#A9560F]">{formatINR(pendingAmount)}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-ink-500">Settlement completion</span>
              <span className="font-semibold text-ink-900">{paidPercent}%</span>
            </div>
            <ProgressBar value={paidPercent} />
          </div>
        </div>
      </div>

      {/* Active Shipment Live Tracker */}
      {activeShipment && <ShipmentTimelineCard shipment={activeShipment} />}

      {/* Recent RFQs + Attention Required */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-sage-200 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-sage-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink-900">Recent RFQs</h2>
            <Link to="/app/rfqs" className="text-xs font-medium text-forest-700 hover:text-forest-800">View all</Link>
          </div>
          <div className="divide-y divide-sage-100">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <div key={i} className="px-5 py-4"><div className="skeleton h-5 w-full" /></div>)
            ) : (
              rfqs.slice(0, 4).map((rfq) => (
                <Link key={rfq.id} to="/app/rfqs" className="block px-5 py-3.5 table-row-hover transition-colors">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-900 truncate">{rfq.title}</p>
                      <p className="text-xs text-ink-500 mt-0.5">{rfq.id} · {rfq.materials.length} material(s) · {rfq.invitedSupplierNames.length} suppliers</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs text-ink-500">{rfq.responseCount} responses</span>
                      <RFQStatusBadge status={rfq.status} />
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
            {buyerAttention.map((item) => {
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

      {/* Purchase Order Overview */}
      <div className="rounded-2xl border border-sage-200 bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-sage-200 px-5 py-4">
          <h2 className="text-sm font-semibold text-ink-900">Purchase Order Overview</h2>
          <Link to="/app/purchase-orders" className="text-xs font-medium text-forest-700 hover:text-forest-800">View all</Link>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-sage-200 bg-sage-50/50">
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">PO Number</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Supplier</th>
                <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase text-ink-500">Value</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Delivery Date</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Fulfillment</th>
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase text-ink-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i}><td colSpan={6} className="px-5 py-4"><div className="skeleton h-5 w-full" /></td></tr>
                ))
              ) : (
                pos.map((po) => (
                  <tr key={po.id} className="table-row-hover">
                    <td className="px-5 py-3 text-sm font-medium text-ink-900">
                      <Link to={`/app/purchase-orders/${po.id}`} className="hover:text-forest-700">{po.poNumber}</Link>
                    </td>
                    <td className="px-5 py-3 text-sm text-ink-600">{po.supplierName}</td>
                    <td className="px-5 py-3 text-sm text-ink-700 text-right tabular-nums">{formatINR(po.value)}</td>
                    <td className="px-5 py-3 text-sm text-ink-600">{new Date(po.deliveryDate).toLocaleDateString('en-IN')}</td>
                    <td className="px-5 py-3">
                      <ProgressBar value={po.fulfillmentPercent} size="sm" showLabel className="w-28" />
                    </td>
                    <td className="px-5 py-3"><POStatusBadge status={po.status} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Timeline + Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-sage-200 bg-white shadow-soft p-5">
          <h2 className="text-sm font-semibold text-ink-900 mb-4">Procurement Activity Timeline</h2>
          <Timeline events={buyerActivity} />
        </div>

        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft p-5">
          <h2 className="text-sm font-semibold text-ink-900 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            {[
              { to: '/app/rfqs/new', icon: Plus, label: 'Create RFQ' },
              { to: '/app/marketplace', icon: Store, label: 'Browse Marketplace' },
              { to: '/app/suppliers', icon: Building2, label: 'Find Suppliers' },
              { to: '/app/quotations', icon: FileCheck, label: 'View Quotations' },
              { to: '/app/purchase-orders', icon: ShoppingBag, label: 'View Purchase Orders' },
              { to: '/app/shipments', icon: Truck, label: 'Track Shipments' },
              { to: '/app/payments', icon: Receipt, label: 'Payments & Invoices' },
              { to: '/app/biogas', icon: Flame, label: 'Biogas Requests' },
            ].map((action) => (
              <Link key={action.to} to={action.to} className="flex items-center justify-between rounded-xl border border-sage-200 px-3.5 py-2.5 text-sm font-medium text-ink-700 hover:bg-sage-50 hover:border-forest-300 transition-all">
                <span className="flex items-center gap-3">
                  <action.icon className="h-4 w-4 text-forest-600" />
                  {action.label}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-ink-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
