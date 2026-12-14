import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, Leaf, MapPin, ShieldCheck, Star } from 'lucide-react';
import { getMaterial, getSupplier, listReviews } from '@/data/store';
import { formatINR } from '@/utils/format';
import { AvailabilityBadge, Button, CertificationBadge, NotFoundState, SustainabilityScore, VerificationBadge } from '@/components/ui';

export function PublicMaterialDetailPage() {
  const { id } = useParams();
  const material = id ? getMaterial(id) : undefined;
  if (!material) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <NotFoundState />
      </div>
    );
  }
  const supplier = getSupplier(material.supplierId);
  const reviews = listReviews(material.id);

  return (
    <div className="bg-white">
      <section className="bg-blueprint-iso py-10 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link to="/materials" className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F2B57F] hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Marketplace
          </Link>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-white">{material.category}</span>
            {material.supplierVerified && <VerificationBadge status="verified" />}
            <AvailabilityBadge availability={material.availability} />
            <SustainabilityScore score={material.sustainabilityScore} />
          </div>
          <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">{material.name}</h1>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-forest-100/90">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#F2B57F]" /> {material.location}</span>
            <span className="flex items-center gap-1.5"><Building2 className="h-4 w-4 text-[#F2B57F]" /> {material.supplierName}</span>
          </div>
        </div>
      </section>

      <div className="sec-tint py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <div className="overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-soft">
                {material.images?.[0] && (
                  <img src={material.images[0]} alt={material.name} className="h-64 w-full object-cover" />
                )}
                <div className="p-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500">Overview</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{material.description || 'No description provided.'}</p>
                </div>
              </div>

          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-ink-900">Commercial & Technical Specifications</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-sage-100">
              {[
                { label: 'Price', value: `${formatINR(material.price)} / ${material.uom}` },
                { label: 'MOQ', value: `${material.moq} ${material.uom}` },
                { label: 'Available Stock', value: `${material.availableStock.toLocaleString('en-IN')} ${material.uom}` },
                { label: 'Lead Time', value: material.leadTime || '—' },
                { label: 'Grade', value: material.grade || '—' },
                { label: 'Moisture', value: material.moisture || '—' },
                { label: 'Calorific Value', value: material.calorificValue || '—' },
                { label: 'Ash Content', value: material.ashContent || '—' },
                { label: 'Packaging', value: material.packaging || '—' },
              ].map((item) => (
                <div key={item.label} className="bg-white px-4 py-3">
                  <p className="text-xs uppercase tracking-wide text-ink-500">{item.label}</p>
                  <p className="mt-1 text-sm font-medium text-ink-900">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
            <h2 className="text-sm font-semibold text-ink-900 mb-3">Certifications & Reviews</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {material.certifications.length > 0
                ? material.certifications.map((c) => <CertificationBadge key={c} name={c} />)
                : <span className="text-sm text-ink-500">No certifications listed.</span>}
            </div>
            {reviews.length > 0 && (
              <div className="space-y-3 border-t border-sage-100 pt-4">
                {reviews.map((r) => (
                  <div key={r.id} className="rounded-lg bg-sage-50 p-3">
                    <div className="flex items-center justify-between text-xs text-ink-500">
                      <span className="font-medium text-ink-800">{r.buyerName}</span>
                      <span className="flex items-center gap-1 text-amber-500"><Star className="h-3.5 w-3.5 fill-current" /> {r.rating}/5</span>
                    </div>
                    <p className="mt-1 text-sm text-ink-700">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-sage-200 bg-white p-6 shadow-soft sticky top-24">
            <p className="text-xs uppercase tracking-wide text-ink-500">Indicative Price</p>
            <p className="mt-1 text-3xl font-bold text-ink-900">{formatINR(material.price)}<span className="text-sm font-normal text-ink-500">/{material.uom}</span></p>
            <p className="mt-1 text-xs text-ink-500">MOQ: {material.moq} {material.uom} · {material.pricingType === 'contract' ? 'Contract' : 'Spot'} pricing</p>
            <div className="mt-5 space-y-2">
              <Link to="/login" className="block"><Button className="w-full bg-[#E77817] hover:bg-[#cf6710]">Sign In to Request Quote</Button></Link>
              <Link to="/register" className="block"><Button variant="outline" className="w-full">Create Buyer Account</Button></Link>
            </div>
            {supplier && (
              <div className="mt-6 border-t border-sage-100 pt-4">
                <p className="text-xs font-semibold uppercase text-ink-500 mb-2">Supplier</p>
                <p className="text-sm font-semibold text-ink-900 flex items-center gap-1.5">
                  {supplier.name}
                  {supplier.verification === 'verified' && <ShieldCheck className="h-4 w-4 text-forest-600" />}
                </p>
                <p className="text-xs text-ink-500 mt-1">{supplier.location}</p>
                <p className="text-xs text-ink-600 mt-2 line-clamp-3">{supplier.description}</p>
              </div>
            )}
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-forest-50 p-3 text-xs text-forest-800">
              <Leaf className="h-4 w-4 shrink-0" />
              <span>Sustainability Score: {material.sustainabilityScore}/100</span>
            </div>
          </div>
        </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
