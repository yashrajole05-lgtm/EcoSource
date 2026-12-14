import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, PackageCheck, Clock, IndianRupee, MapPin, Check, X, ArrowRight } from 'lucide-react';
import { acceptJob, listShipments, rejectJob } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import { Badge, Button, Stat, useToast } from '@/components/ui';

const STEPS = ['requested', 'assigned', 'picked-up', 'in-transit', 'delivered'] as const;

export function LogisticsDashboard() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [jobs, setJobs] = useState(() => listShipments(user));

  const reload = () => setJobs(listShipments(user));

  const available = jobs.filter((s) => s.status === 'requested');
  const assigned = jobs.filter((s) => s.logisticsPartnerId === user?.organizationId && s.status === 'assigned');
  const transit = jobs.filter((s) => s.logisticsPartnerId === user?.organizationId && (s.status === 'picked-up' || s.status === 'in-transit'));
  const delivered = jobs.filter((s) => s.logisticsPartnerId === user?.organizationId && s.status === 'delivered');
  const activeDispatch = [...assigned, ...transit];
  const earnings = delivered.reduce((sum, s) => sum + s.transportFee, 0);

  const handleAccept = (id: string) => {
    if (!user) return;
    try {
      acceptJob(id, user);
      reload();
      notify('success', 'Transport job accepted.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to accept job.');
    }
  };

  const handleDecline = (id: string) => {
    if (!user) return;
    try {
      rejectJob(id, user);
      reload();
      notify('info', 'Job declined.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to decline job.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Fleet Command Header */}
      <section className="bg-blueprint-iso relative overflow-hidden rounded-2xl p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 font-semibold text-[#F2B57F]">
                Logistics Fleet Command
              </span>
              <span className="text-forest-200">{user?.organizationName ?? 'Partner'}</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              Good day, {user?.name?.split(' ')[0] ?? 'Partner'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-forest-100/90">
              {available.length} open pickup request(s), {activeDispatch.length} active dispatch(es) in progress, and {delivered.length} delivered POD(s).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/app/shipments">
              <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
                All Shipments
              </Button>
            </Link>
            <Link to="/app/logistics/jobs">
              <Button rightIcon={<ArrowRight className="h-4 w-4" />} className="bg-[#E77817] text-white hover:bg-[#cf6710]">
                Open Job Board
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Available jobs" value={available.length} hint="Ready to accept" icon={Truck} />
        <Stat label="Pending pickups" value={assigned.length} hint="Assign vehicle & driver" icon={Clock} />
        <Stat label="In transit" value={transit.length} hint="Live on route" icon={PackageCheck} />
        <Stat label="Transport earnings" value={formatINR(earnings)} icon={IndianRupee} hint={`${delivered.length} delivered`} />
      </div>

      {/* Active Dispatch Route Board + Available Job Queue */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-sage-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-ink-900">Active Dispatch Route Board</h2>
              <p className="text-xs text-ink-500">Live 5-step timeline shared with buyer and seller</p>
            </div>
            <Link to="/app/logistics/jobs" className="text-xs font-semibold text-forest-700">Manage all →</Link>
          </div>

          {activeDispatch.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-500">No active dispatches right now. Accept an available job to start.</p>
          ) : (
            <div className="space-y-4">
              {activeDispatch.map((s) => {
                const idx = STEPS.indexOf(s.status as (typeof STEPS)[number]);
                return (
                  <div key={s.id} className="rounded-xl border border-sage-200 bg-sage-50/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <Link to={`/app/shipments/${s.id}`} className="font-semibold text-ink-900 hover:text-forest-700">{s.trackingNumber}</Link>
                        <Badge variant="teal">{s.status.replace('-', ' ')}</Badge>
                      </div>
                      <Link to={`/app/shipments/${s.id}`}>
                        <Button size="sm" variant="outline">Update / POD</Button>
                      </Link>
                    </div>
                    <p className="flex items-center gap-1.5 text-xs text-ink-700 mb-3">
                      <MapPin className="h-3.5 w-3.5 text-forest-600" />
                      <span>{s.pickupLocation} → {s.destination} · {s.materialType} ({s.estimatedWeight})</span>
                    </p>
                    <div className="grid grid-cols-5 gap-1 text-center text-[11px] font-medium">
                      {STEPS.map((step, stepIdx) => (
                        <div key={step} className={`rounded-md px-1.5 py-1 capitalize ${idx >= stepIdx ? 'bg-forest-600 text-white' : 'bg-white border border-sage-200 text-ink-400'}`}>
                          {step.replace('-', ' ')}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-sage-200 bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-ink-900">Available Pickup Requests</h2>
            <span className="rounded-full bg-[#FDEEE3] px-2.5 py-0.5 text-xs font-bold text-[#A9560F]">{available.length} open</span>
          </div>

          {available.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-500">All open transport requests have been assigned.</p>
          ) : (
            <div className="space-y-3">
              {available.map((s) => (
                <div key={s.id} className="rounded-xl border border-sage-200 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/app/shipments/${s.id}`} className="text-sm font-semibold text-ink-900 hover:text-forest-700">{s.trackingNumber}</Link>
                      <p className="text-xs text-ink-600 mt-0.5">{s.materialType} · {s.estimatedWeight}</p>
                      <p className="text-xs text-ink-500 mt-0.5">{s.pickupLocation} → {s.destination}</p>
                    </div>
                    <span className="text-sm font-bold text-ink-900">{formatINR(s.transportFee)}</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" leftIcon={<Check className="h-3.5 w-3.5" />} onClick={() => handleAccept(s.id)}>Accept</Button>
                    <Button size="sm" variant="outline" leftIcon={<X className="h-3.5 w-3.5" />} onClick={() => handleDecline(s.id)}>Decline</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Delivered History */}
      <div className="rounded-2xl border border-sage-200 bg-white p-5 shadow-soft">
        <h2 className="text-sm font-semibold text-ink-900 mb-3">Completed & All Assigned Jobs</h2>
        <ul className="divide-y divide-sage-100">
          {jobs.slice(0, 6).map((s) => (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <div>
                <Link to={`/app/shipments/${s.id}`} className="font-medium text-ink-900 hover:text-forest-700">{s.trackingNumber}</Link>
                <span className="ml-2 text-xs text-ink-500">{s.pickupLocation} → {s.destination}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-ink-700">{formatINR(s.transportFee)}</span>
                <Badge variant={s.status === 'delivered' ? 'green' : s.status === 'requested' ? 'amber' : 'teal'}>{s.status}</Badge>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
