import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, ShieldCheck, FileText, ShoppingBag, Users, ArrowRight, Clock,
  Truck, Flame, UserCheck, FolderTree, IndianRupee,
} from 'lucide-react';
import { fetchOrganizations, fetchUsers, fetchRFQs, fetchPurchaseOrders } from '@/api';
import { listAudit, listBiogasRequests, listLeads, listShipments, platformStats } from '@/data/store';
import { formatINR } from '@/utils/format';
import type { Organization, User, RFQ, PurchaseOrder } from '@/types';
import { Stat, VerificationBadge, LoadingSkeleton, Button, ProgressBar } from '@/components/ui';

export function AdminDashboard() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [rfqs, setRFQs] = useState<RFQ[]>([]);
  const [pos, setPOs] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchOrganizations(), fetchUsers(), fetchRFQs(), fetchPurchaseOrders()]).then(([o, u, r, p]) => {
      setOrgs(o);
      setUsers(u);
      setRFQs(r);
      setPOs(p);
      setLoading(false);
    });
  }, []);

  const stats = platformStats();
  const shipments = listShipments();
  const leads = listLeads();
  const biogasReqs = listBiogasRequests();
  const auditLogs = listAudit().slice(0, 5);

  const verifiedSuppliers = orgs.filter((o) => o.type === 'supplier' && o.verification === 'verified').length;
  const totalSuppliers = orgs.filter((o) => o.type === 'supplier').length || 1;
  const pendingVerification = orgs.filter((o) => o.verification === 'pending').length;
  const activeRFQs = rfqs.filter((r) => r.status === 'open' || r.status === 'responses-received').length;
  const activePOs = pos.filter((p) => p.status !== 'fulfilled' && p.status !== 'cancelled').length;

  const verificationPct = Math.round((verifiedSuppliers / totalSuppliers) * 100);
  const deliveryPct = shipments.length ? Math.round((shipments.filter((s) => s.status === 'delivered').length / shipments.length) * 100) : 0;
  const leadQualifiedPct = leads.length ? Math.round((leads.filter((l) => ['qualified', 'converted'].includes(l.status)).length / leads.length) * 100) : 0;
  const biogasActivePct = biogasReqs.length ? Math.round((biogasReqs.filter((b) => ['approved', 'in-progress', 'completed'].includes(b.status)).length / biogasReqs.length) * 100) : 0;

  const pendingOrgs = orgs.filter((o) => o.verification === 'pending');

  return (
    <div className="space-y-6">
      {/* Control Tower Header */}
      <section className="bg-blueprint-iso relative overflow-hidden rounded-2xl p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-[#F2B57F]">
              Platform Control Tower
            </span>
            <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              EcoSource Platform Administration
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-forest-100/90">
              {orgs.length} organizations · {users.length} accounts · {stats.shipments} shipments · {stats.leads} leads · {formatINR(stats.revenue)} settled INR volume.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/app/admin/leads">
              <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
                Leads ({stats.leads})
              </Button>
            </Link>
            <Link to="/app/admin/verification">
              <Button className="bg-[#E77817] text-white hover:bg-[#cf6710]">
                Verification Queue ({pendingVerification})
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Stat label="Organizations" value={loading ? null : orgs.length} hint={`${verifiedSuppliers} verified suppliers`} icon={Building2} loading={loading} />
        <Stat label="Settled Revenue" value={formatINR(stats.revenue)} hint={`${activePOs} open POs`} icon={IndianRupee} />
        <Stat label="Pending Verification" value={loading ? null : pendingVerification} hint="Supplier / logistics KYC" icon={Clock} loading={loading} />
        <Stat label="Active RFQs" value={loading ? null : activeRFQs} hint={`${rfqs.length} total RFQs`} icon={FileText} loading={loading} />
        <Stat label="Leads & Biogas" value={`${stats.leads} / ${stats.biogas}`} hint="Leads / Biogas reqs" icon={ShoppingBag} />
      </div>

      {/* Platform Health Telemetry */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Supplier verification rate', value: verificationPct, hint: `${verifiedSuppliers} of ${totalSuppliers} suppliers`, to: '/app/admin/verification' },
          { label: 'Shipment POD completion', value: deliveryPct, hint: `${shipments.filter((s) => s.status === 'delivered').length} of ${shipments.length} delivered`, to: '/app/admin/shipments' },
          { label: 'Lead qualification', value: leadQualifiedPct, hint: `${leads.length} total EcoBot/contact leads`, to: '/app/admin/leads' },
          { label: 'Biogas approved / active', value: biogasActivePct, hint: `${biogasReqs.length} total requests`, to: '/app/admin/biogas' },
        ].map((metric) => (
          <Link key={metric.label} to={metric.to} className="rounded-2xl border border-sage-200 bg-white p-4 shadow-soft transition hover:border-forest-300">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-ink-800">{metric.label}</span>
              <span className="font-bold text-forest-700">{metric.value}%</span>
            </div>
            <ProgressBar value={metric.value} size="sm" />
            <p className="mt-2 text-xs text-ink-500">{metric.hint}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Verification Queue */}
        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-sage-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink-900">Verification Queue</h2>
            <Link to="/app/admin/verification" className="text-xs font-medium text-forest-700 hover:text-forest-800">View all</Link>
          </div>
          <div className="divide-y divide-sage-100">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <div key={i} className="px-5 py-4"><LoadingSkeleton className="h-5 w-full" /></div>)
            ) : pendingOrgs.length === 0 ? (
              <p className="px-5 py-8 text-sm text-ink-500 text-center">No organizations pending verification.</p>
            ) : (
              pendingOrgs.map((org) => (
                <Link key={org.id} to={`/app/admin/verification/${org.id}`} className="block px-5 py-3.5 table-row-hover transition-colors">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-900 truncate">{org.name}</p>
                      <p className="text-xs text-ink-500 mt-0.5">{org.industry} · {org.location}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <VerificationBadge status={org.verification} />
                      <Button size="sm" variant="outline">Review</Button>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Recent Audit Trail */}
        <div className="rounded-2xl border border-sage-200 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-sage-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-ink-900">Live Platform Audit Stream</h2>
            <Link to="/app/admin/audit" className="text-xs font-medium text-forest-700 hover:text-forest-800">View all</Link>
          </div>
          <div className="divide-y divide-sage-100">
            {auditLogs.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-ink-900 truncate">{a.action} · <span className="text-forest-700">{a.target}</span></p>
                  <p className="text-xs text-ink-500">By {a.actor}</p>
                </div>
                <span className="text-xs text-ink-400 shrink-0">{new Date(a.timestamp).toLocaleDateString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Platform Administration Modules */}
      <div className="rounded-2xl border border-sage-200 bg-white shadow-soft p-5">
        <h2 className="text-sm font-semibold text-ink-900 mb-4">Administration Modules</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/app/admin/organizations" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <Building2 className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">{orgs.length} Organizations</p>
            <p className="text-xs text-ink-500 mt-0.5">{orgs.filter((o) => o.type === 'supplier').length} suppliers, {orgs.filter((o) => o.type === 'buyer').length} buyers</p>
          </Link>
          <Link to="/app/admin/users" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <Users className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">{users.length} Users</p>
            <p className="text-xs text-ink-500 mt-0.5">Across all organizations</p>
          </Link>
          <Link to="/app/admin/verification" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <ShieldCheck className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">{pendingVerification} Pending KYC</p>
            <p className="text-xs text-ink-500 mt-0.5">Awaiting verification review</p>
          </Link>
          <Link to="/app/admin/audit" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <FileText className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">Audit Logs</p>
            <p className="text-xs text-ink-500 mt-0.5 flex items-center gap-1">Security & activity events <ArrowRight className="h-3 w-3" /></p>
          </Link>
          <Link to="/app/admin/leads" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <UserCheck className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">{stats.leads} Leads</p>
            <p className="text-xs text-ink-500 mt-0.5">Manage EcoBot & contact leads</p>
          </Link>
          <Link to="/app/admin/biogas" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <Flame className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">{stats.biogas} Biogas Requests</p>
            <p className="text-xs text-ink-500 mt-0.5">Approvals & installation updates</p>
          </Link>
          <Link to="/app/admin/shipments" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <Truck className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">{stats.shipments} Shipments</p>
            <p className="text-xs text-ink-500 mt-0.5">Monitor transit & POD</p>
          </Link>
          <Link to="/app/admin/categories" className="rounded-xl border border-sage-200 p-4 hover:border-forest-300 hover:shadow-soft transition-all">
            <FolderTree className="h-5 w-5 text-forest-600 mb-2" />
            <p className="text-sm font-semibold text-ink-900">Categories</p>
            <p className="text-xs text-ink-500 mt-0.5">Manage product categories</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
