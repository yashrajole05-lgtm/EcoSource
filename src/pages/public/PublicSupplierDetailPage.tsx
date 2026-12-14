import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Building2, CheckCircle2, Factory, FileCheck2,
  Leaf, Mail, MapPin, Phone, ShieldCheck, Star, Calendar,
} from 'lucide-react';
import { getSupplier, listReviews, listSupplierMaterials } from '@/data/store';
import { formatINR } from '@/utils/format';
import {
  AvailabilityBadge, Badge, Button, NotFoundState, SustainabilityScore, VerificationBadge,
} from '@/components/ui';
import { Reveal } from '@/components/ui/Reveal';

export function PublicSupplierDetailPage() {
  const { id } = useParams();
  const supplier = id ? getSupplier(id) : undefined;

  if (!supplier) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <NotFoundState />
      </div>
    );
  }

  const materials = listSupplierMaterials(supplier.id).filter((m) => m.listingStatus !== 'inactive' && m.listingStatus !== 'draft');
  const allReviews = listReviews().filter((r) => r.supplierId === supplier.id && r.status === 'published');

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-blueprint-iso relative overflow-hidden py-14 text-white lg:py-20">
        {supplier.image && (
          <img src={supplier.image} alt={supplier.name} className="absolute inset-0 h-full w-full object-cover opacity-15" />
        )}
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link to="/suppliers" className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F2B57F] hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> All Associated Suppliers
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <VerificationBadge status={supplier.verification} />
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-medium text-forest-50">
                  EcoSource Associated Partner
                </span>
                {supplier.rating && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E77817]/20 border border-[#E77817]/40 px-2.5 py-0.5 text-xs font-semibold text-[#F2B57F]">
                    <Star className="h-3 w-3 fill-current" /> {supplier.rating} / 5.0
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl font-semibold text-white sm:text-5xl">{supplier.name}</h1>
              <p className="mt-3 flex flex-wrap items-center gap-4 text-sm text-forest-100/90">
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#F2B57F]" /> {supplier.location}</span>
                <span className="flex items-center gap-1.5"><Building2 className="h-4 w-4 text-[#F2B57F]" /> {supplier.industry}</span>
                {supplier.yearsActive && (
                  <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#F2B57F]" /> {supplier.yearsActive} years operating</span>
                )}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest-100/90">
                {supplier.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/login">
                  <Button className="bg-[#E77817] text-white hover:bg-[#cf6710]" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Invite to RFQ
                  </Button>
                </Link>
                <Link to="/materials">
                  <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
                    Explore Marketplace
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm shadow-pop">
                {supplier.image ? (
                  <img src={supplier.image} alt={supplier.name} className="h-60 w-full rounded-xl object-cover" />
                ) : (
                  <div className="flex h-60 w-full items-center justify-center rounded-xl bg-forest-900">
                    <Factory className="h-12 w-12 text-forest-300" />
                  </div>
                )}
                <div className="grid grid-cols-3 gap-2 p-3 text-center">
                  <div className="rounded-lg bg-white/10 p-2.5">
                    <p className="font-display text-xl font-bold text-white">{materials.length}</p>
                    <p className="text-[11px] text-forest-100">Active SKUs</p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-2.5">
                    <p className="font-display text-xl font-bold text-[#F2B57F]">{supplier.certifications?.length ?? 0}</p>
                    <p className="text-[11px] text-forest-100">Certifications</p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-2.5">
                    <p className="font-display text-xl font-bold text-white">{supplier.facilities?.length ?? 1}</p>
                    <p className="text-[11px] text-forest-100">Plants / Depots</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Associated With EcoSource + Compliance */}
      <section className="sec-light py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Platform Association</p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
                    How {supplier.name} Operates on EcoSource
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    Onboarded on {new Date(supplier.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} as an India-registered {supplier.type} partner. They respond to buyer RFQs with GST-compliant quotations, negotiate commercial contracts, and coordinate bulk dispatches through EcoSource logistics partners.
                  </p>
                </div>

                {/* Documents / KYC */}
                <div className="rounded-2xl border border-sage-200 bg-[#F7FAF9] p-6">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-ink-900 mb-4">
                    <FileCheck2 className="h-4 w-4 text-forest-700" /> Verified Business & Association Documents
                  </h3>
                  {supplier.documents && supplier.documents.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {supplier.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between rounded-xl border border-sage-200 bg-white px-4 py-3">
                          <div>
                            <p className="text-sm font-semibold text-ink-900">{doc.name}</p>
                            <p className="text-xs text-ink-500">{doc.type} · Submitted {new Date(doc.uploadedAt).toLocaleDateString('en-IN')}</p>
                          </div>
                          <Badge variant={doc.status === 'approved' ? 'green' : doc.status === 'rejected' ? 'red' : 'amber'}>
                            {doc.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-ink-600">Standard GST & organization verification completed with EcoSource compliance team.</p>
                  )}
                </div>

                {/* Operating Facilities */}
                <div className="rounded-2xl border border-sage-200 bg-white p-6 shadow-soft">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-ink-900 mb-4">
                    <Factory className="h-4 w-4 text-forest-700" /> Operating Plants & Storage Depots
                  </h3>
                  {supplier.facilities && supplier.facilities.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {supplier.facilities.map((fac) => (
                        <div key={fac.id} className="rounded-xl border border-sage-200 bg-sage-50/50 p-4">
                          <p className="text-sm font-bold text-ink-900">{fac.name}</p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-ink-500">
                            <MapPin className="h-3.5 w-3.5 text-forest-600" /> {fac.location}
                          </p>
                          {fac.capacity && (
                            <p className="mt-2 inline-block rounded-md bg-forest-50 px-2.5 py-1 text-xs font-semibold text-forest-800">
                              Capacity: {fac.capacity}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-ink-500">Primary dispatch hub: {supplier.address ?? supplier.location}</p>
                  )}
                </div>
              </div>

              {/* Right Sidebar: Contact + Certifications */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl border border-sage-200 bg-white p-6 shadow-card">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-ink-500 mb-4">Organization Details</h3>
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-500">Verification</dt>
                      <dd><VerificationBadge status={supplier.verification} /></dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-500">Status</dt>
                      <dd className="font-semibold capitalize text-ink-900">{supplier.status}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-500">Country</dt>
                      <dd className="font-semibold text-ink-900">{supplier.country}</dd>
                    </div>
                    {supplier.address && (
                      <div className="border-t border-sage-100 pt-3">
                        <dt className="text-xs font-semibold uppercase text-ink-400">Registered Address</dt>
                        <dd className="mt-1 text-xs text-ink-700">{supplier.address}</dd>
                      </div>
                    )}
                    {supplier.contactEmail && (
                      <div className="flex items-center gap-2 text-xs text-ink-600 pt-1">
                        <Mail className="h-3.5 w-3.5 text-forest-600" /> {supplier.contactEmail}
                      </div>
                    )}
                    {supplier.contactPhone && (
                      <div className="flex items-center gap-2 text-xs text-ink-600">
                        <Phone className="h-3.5 w-3.5 text-forest-600" /> {supplier.contactPhone}
                      </div>
                    )}
                  </dl>
                </div>

                <div className="rounded-2xl border border-sage-200 bg-white p-6 shadow-soft">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-ink-900 mb-3">
                    <ShieldCheck className="h-4 w-4 text-forest-700" /> Quality & Compliance Certifications
                  </h3>
                  {supplier.certifications && supplier.certifications.length > 0 ? (
                    <div className="space-y-2.5">
                      {supplier.certifications.map((c) => (
                        <div key={c.id} className="rounded-xl border border-sage-200 bg-sage-50/40 p-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                              <CheckCircle2 className="h-3.5 w-3.5 text-forest-600" /> {c.name}
                            </span>
                            <Badge variant={c.status === 'valid' ? 'green' : 'amber'}>{c.status}</Badge>
                          </div>
                          <p className="mt-1 text-xs text-ink-500">
                            {c.issuer}{c.expiresAt ? ` · Valid until ${c.expiresAt}` : ''}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-ink-500">No external certifications recorded yet.</p>
                  )}
                </div>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Supplied Materials Catalog */}
      <section className="sec-tint py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Live Supply Portfolio</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink-900">
                Materials Supplied by {supplier.name}
              </h2>
            </div>
            <Link to="/materials" className="text-sm font-semibold text-forest-700 hover:text-[#E77817]">
              Browse full marketplace →
            </Link>
          </div>

          {materials.length === 0 ? (
            <div className="rounded-2xl border border-sage-200 bg-white p-8 text-center text-sm text-ink-500">
              No active materials currently listed for this supplier.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {materials.map((m) => (
                <Link key={m.id} to={`/materials/${m.id}`} className="sp-card flex flex-col overflow-hidden p-0">
                  {m.images?.[0] && <img src={m.images[0]} alt={m.name} className="h-44 w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-forest-700">{m.category}</span>
                      <SustainabilityScore score={m.sustainabilityScore} />
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-ink-900">{m.name}</h3>
                    <p className="mt-1 text-xs text-ink-500">{m.grade} · {m.leadTime}</p>
                    <div className="mt-4 flex items-end justify-between border-t border-sage-100 pt-3">
                      <div>
                        <p className="text-lg font-bold text-ink-900">{formatINR(m.price)}<span className="text-xs font-normal text-ink-500">/{m.uom}</span></p>
                        <p className="text-xs text-ink-500">MOQ {m.moq} {m.uom} · Stock {m.availableStock.toLocaleString('en-IN')}</p>
                      </div>
                      <AvailabilityBadge availability={m.availability} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {allReviews.length > 0 && (
            <div className="mt-12 rounded-2xl border border-sage-200 bg-white p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-base font-bold text-ink-900 mb-4">
                <Leaf className="h-4 w-4 text-forest-600" /> Buyer Feedback on {supplier.name}
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {allReviews.map((rev) => (
                  <div key={rev.id} className="rounded-xl border border-sage-100 bg-sage-50/50 p-4">
                    <div className="flex items-center justify-between text-xs text-ink-500">
                      <span className="font-semibold text-ink-900">{rev.buyerName} · {rev.materialName}</span>
                      <span className="flex items-center gap-1 font-semibold text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {rev.rating}/5
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-700">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
