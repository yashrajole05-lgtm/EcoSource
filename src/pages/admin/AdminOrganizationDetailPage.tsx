import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, MapPin, Factory, Leaf, ShieldCheck, Package } from 'lucide-react';
import { fetchOrganization, fetchSupplierMaterials } from '@/api';
import { formatINR } from '@/utils/format';
import type { Organization, Material } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { VerificationBadge, CertificationBadge, Button, LoadingSkeleton, NotFoundState, SustainabilityScore, AvailabilityBadge } from '@/components/ui';

export function AdminOrganizationDetailPage() {
  const { id } = useParams();
  const [org, setOrg] = useState<Organization | null>(null);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchOrganization(id!), fetchSupplierMaterials(id!)]).then(([o, m]) => {
      setOrg(o ?? null);
      setMaterials(m);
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
  if (!org) return <NotFoundState />;

  return (
    <div>
      <PageHeader
        title={org.name}
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Organizations', to: '/app/admin/organizations' }, { label: org.name }]}
        actions={
          <>
            <Link to="/app/admin/organizations"><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back</Button></Link>
            {org.verification === 'pending' && <Link to={`/app/admin/verification/${org.id}`}><Button>Review Verification</Button></Link>}
          </>
        }
      />

      <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft mb-6">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-forest-50">
            <Building2 className="h-6 w-6 text-forest-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-ink-900">{org.name}</h2>
              <VerificationBadge status={org.verification} />
            </div>
            <p className="text-sm text-ink-500 flex items-center gap-1.5 mt-0.5"><MapPin className="h-4 w-4" /> {org.location} · {org.industry}</p>
          </div>
        </div>
        <p className="text-sm text-ink-600 leading-relaxed max-w-3xl">{org.description}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Certifications */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3 flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-forest-600" /> Certifications</h3>
            {org.certifications && org.certifications.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {org.certifications.map((c) => (
                  <div key={c.id} className="flex items-center gap-2 rounded-lg border border-sage-200 px-3 py-2">
                    <Leaf className="h-4 w-4 text-teal-600" />
                    <div>
                      <p className="text-sm font-medium text-ink-800">{c.name}</p>
                      <p className="text-xs text-ink-500">{c.issuer} · {c.status === 'valid' ? `Expires ${c.expiresAt}` : c.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : <p className="text-sm text-ink-500">No certifications listed.</p>}
          </div>

          {/* Facilities */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3 flex items-center gap-2"><Factory className="h-4 w-4 text-forest-600" /> Operating Facilities</h3>
            {org.facilities && org.facilities.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-3">
                {org.facilities.map((f) => (
                  <div key={f.id} className="rounded-lg border border-sage-200 p-4">
                    <p className="text-sm font-medium text-ink-900">{f.name}</p>
                    <p className="text-xs text-ink-500 mt-0.5 flex items-center gap-1"><MapPin className="h-3 w-3" /> {f.location}</p>
                    {f.capacity && <p className="text-xs text-ink-500 mt-1">Capacity: {f.capacity}</p>}
                  </div>
                ))}
              </div>
            ) : <p className="text-sm text-ink-500">No facilities listed.</p>}
          </div>

          {/* Materials */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h3 className="text-sm font-semibold text-ink-900 flex items-center gap-2"><Package className="h-4 w-4 text-forest-600" /> Material Catalog</h3>
            </div>
            {materials.length > 0 ? (
              <div className="divide-y divide-sage-100">
                {materials.map((m) => (
                  <div key={m.id} className="px-5 py-3.5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink-900 truncate">{m.name}</p>
                        <p className="text-xs text-ink-500 mt-0.5">{m.category} · {formatINR(m.price)}/{m.uom}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <SustainabilityScore score={m.sustainabilityScore} />
                        <AvailabilityBadge availability={m.availability} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : <p className="px-5 py-8 text-sm text-ink-500 text-center">No materials published.</p>}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Organization Profile</h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500">Type</dt><dd className="text-ink-800 font-medium capitalize">{org.type}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Industry</dt><dd className="text-ink-800 font-medium">{org.industry}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Country</dt><dd className="text-ink-800 font-medium">{org.country}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Materials</dt><dd className="text-ink-800 font-medium">{org.materialsCount}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Status</dt><dd className="text-ink-800 font-medium capitalize">{org.status}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Verification</dt><dd><VerificationBadge status={org.verification} /></dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Joined</dt><dd className="text-ink-800 font-medium">{new Date(org.createdAt).toLocaleDateString()}</dd></div>
              {org.yearsActive && <div className="flex justify-between"><dt className="text-ink-500">Years Active</dt><dd className="text-ink-800 font-medium">{org.yearsActive}</dd></div>}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
