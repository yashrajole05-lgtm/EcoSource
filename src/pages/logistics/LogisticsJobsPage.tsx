import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, Check, X, ArrowRight, MapPin } from 'lucide-react';
import { acceptJob, listShipments, rejectJob } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, EmptyState, Tabs, useToast } from '@/components/ui';

type JobTab = 'available' | 'active' | 'delivered';

export function LogisticsJobsPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState<JobTab>('available');
  const [jobs, setJobs] = useState(() => listShipments(user));

  const reload = () => setJobs(listShipments(user));

  const available = jobs.filter((s) => s.status === 'requested');
  const active = jobs.filter(
    (s) => s.logisticsPartnerId === user?.organizationId && (s.status === 'assigned' || s.status === 'picked-up' || s.status === 'in-transit')
  );
  const delivered = jobs.filter((s) => s.logisticsPartnerId === user?.organizationId && s.status === 'delivered');

  const visible = tab === 'available' ? available : tab === 'active' ? active : delivered;

  const handleAccept = (id: string) => {
    if (!user) return;
    try {
      acceptJob(id, user);
      reload();
      setTab('active');
      notify('success', 'Transport job accepted. Assign vehicle & driver on the shipment page.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to accept job.');
    }
  };

  const handleDecline = (id: string) => {
    if (!user) return;
    try {
      rejectJob(id, user);
      reload();
      notify('info', 'Job declined and logged.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to decline job.');
    }
  };

  return (
    <div>
      <PageHeader
        title="Transport Job Board"
        description="Accept available pickup requests, manage active dispatches, and upload proof of delivery."
        breadcrumb={[{ label: 'Logistics', to: '/app/logistics' }, { label: 'Job Board' }]}
      />

      <Tabs
        tabs={[
          { key: 'available', label: 'Available Jobs', count: available.length },
          { key: 'active', label: 'Active Deliveries', count: active.length },
          { key: 'delivered', label: 'Delivered', count: delivered.length },
        ]}
        active={tab}
        onChange={(k) => setTab(k as JobTab)}
      />

      <div className="mt-4 space-y-3">
        {visible.length === 0 ? (
          <div className="rounded-xl border border-sage-200 bg-white">
            <EmptyState
              icon={Truck}
              title={`No ${tab} jobs`}
              description={tab === 'available' ? 'New transport requests appear when suppliers accept purchase orders.' : 'Accepted jobs will show up here.'}
            />
          </div>
        ) : (
          visible.map((s) => (
            <div key={s.id} className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <Link to={`/app/shipments/${s.id}`} className="text-base font-semibold text-ink-900 hover:text-forest-700">
                      {s.trackingNumber}
                    </Link>
                    <Badge variant={s.status === 'delivered' ? 'green' : s.status === 'requested' ? 'amber' : 'teal'}>
                      {s.status.replace('-', ' ')}
                    </Badge>
                    <span className="text-xs text-ink-500">Order {s.poNumber}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-700">
                    {s.materialType} · {s.quantity.toLocaleString('en-IN')} {s.uom} ({s.estimatedWeight})
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-600">
                    <MapPin className="h-3.5 w-3.5 text-forest-600" />
                    <span>{s.pickupLocation} → {s.destination}</span>
                  </p>
                  <p className="mt-1 text-xs text-ink-500">
                    Buyer: {s.buyerName} · Seller: {s.sellerName} · Deadline: {new Date(s.deadline).toLocaleDateString('en-IN')}
                  </p>
                  {s.vehicleNumber && (
                    <p className="mt-1 text-xs font-medium text-forest-800">
                      Vehicle {s.vehicleNumber} · Driver {s.driverName} ({s.driverPhone})
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="text-right">
                    <p className="text-xs text-ink-500">Transport fee</p>
                    <p className="text-base font-bold text-ink-900">{formatINR(s.transportFee)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {s.status === 'requested' && (
                      <>
                        <Button size="sm" leftIcon={<Check className="h-3.5 w-3.5" />} onClick={() => handleAccept(s.id)}>
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" leftIcon={<X className="h-3.5 w-3.5" />} onClick={() => handleDecline(s.id)}>
                          Decline
                        </Button>
                      </>
                    )}
                    <Link to={`/app/shipments/${s.id}`}>
                      <Button size="sm" variant={s.status === 'requested' ? 'ghost' : 'primary'} rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                        {s.status === 'requested' ? 'Details' : 'Manage'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
