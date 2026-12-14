import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Building2, ArrowRight, Leaf, Star } from 'lucide-react';
import { fetchMaterial, fetchSupplier } from '@/api';
import { addReview, listReviews } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import type { Material, Organization, Review } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { VerificationBadge, AvailabilityBadge, SustainabilityScore, CertificationBadge, Button, LoadingSkeleton, NotFoundState, Textarea, useToast } from '@/components/ui';

export function MaterialDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { notify } = useToast();
  const [material, setMaterial] = useState<Material | null>(null);
  const [supplier, setSupplier] = useState<Organization | undefined>();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchMaterial(id!), fetchSupplier(material?.supplierId ?? '')]).then(([m, s]) => {
      setMaterial(m ?? null);
      if (m) {
        fetchSupplier(m.supplierId).then(setSupplier);
        setReviews(listReviews(m.id));
      } else setSupplier(s);
      setLoading(false);
    });
  }, [id]);

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!material || !user || !comment.trim()) return;
    addReview({
      materialId: material.id,
      materialName: material.name,
      buyerId: user.id,
      buyerName: user.name,
      supplierId: material.supplierId,
      rating,
      comment: comment.trim(),
    });
    setReviews(listReviews(material.id));
    fetchMaterial(material.id).then((m) => m && setMaterial({ ...m }));
    setComment('');
    setRating(5);
    notify('success', 'Review published.');
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <LoadingSkeleton className="h-8 w-1/3" />
        <LoadingSkeleton className="h-40 w-full" />
        <LoadingSkeleton className="h-40 w-full" />
      </div>
    );
  }

  if (!material) {
    return <NotFoundState />;
  }

  return (
    <div>
      <PageHeader
        title={material.name}
        description={material.description}
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'Marketplace', to: '/app/marketplace' }, { label: material.name }]}
        actions={
          <>
            <Link to="/app/rfqs/new"><Button leftIcon={<ArrowRight className="h-4 w-4" />}>Request Quote</Button></Link>
            <Link to={`/app/suppliers/${material.supplierId}`}><Button variant="outline">View Supplier</Button></Link>
          </>
        }
      />

      {/* Header info */}
      <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            {material.supplierVerified && <VerificationBadge status="verified" />}
            <AvailabilityBadge availability={material.availability} />
            <SustainabilityScore score={material.sustainabilityScore} />
          </div>
          <div className="flex items-center gap-1.5 text-sm text-ink-500">
            <MapPin className="h-4 w-4" /> {material.location}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-ink-500">
            <Building2 className="h-4 w-4" /> <Link to={`/app/suppliers/${material.supplierId}`} className="hover:text-forest-700">{material.supplierName}</Link>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Commercial + Technical */}
        <div className="lg:col-span-2 space-y-6">
          {material.images && material.images.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {material.images.map((src, idx) => (
                <img key={idx} src={src} alt={`${material.name} ${idx + 1}`} className="h-44 w-full rounded-xl border border-sage-200 object-cover" />
              ))}
            </div>
          )}
          {/* Commercial Information */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-ink-900">Commercial Information</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-sage-100">
              {[
                { label: 'Contract Price', value: `${formatINR(material.price)}/${material.uom}` },
                { label: 'Unit', value: material.uom },
                { label: 'MOQ', value: `${material.moq} ${material.uom}` },
                { label: 'Available Stock', value: `${material.availableStock.toLocaleString()} ${material.uom}` },
                { label: 'Lead Time', value: material.leadTime },
                { label: 'Pricing Type', value: material.pricingType === 'contract' ? 'Contract' : 'Spot' },
              ].map((item) => (
                <div key={item.label} className="bg-white px-4 py-3">
                  <p className="text-xs text-ink-500 uppercase tracking-wide">{item.label}</p>
                  <p className="mt-1 text-sm font-medium text-ink-900">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft">
            <div className="border-b border-sage-200 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-ink-900">Technical Specifications</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-sage-100">
              {[
                { label: 'Grade', value: material.grade },
                { label: 'Composition', value: material.composition ?? '—' },
                { label: 'Moisture', value: material.moisture ?? '—' },
                { label: 'Density', value: material.density ?? '—' },
                { label: 'Packaging', value: material.packaging ?? '—' },
                { label: 'Renewable Source', value: material.renewableSource },
              ].map((item) => (
                <div key={item.label} className="bg-white px-4 py-3">
                  <p className="text-xs text-ink-500 uppercase tracking-wide">{item.label}</p>
                  <p className="mt-1 text-sm font-medium text-ink-900">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h2 className="text-sm font-semibold text-ink-900 mb-3">Certifications</h2>
            {material.certifications.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {material.certifications.map((c) => <CertificationBadge key={c} name={c} />)}
              </div>
            ) : (
              <p className="text-sm text-ink-500">No certifications listed.</p>
            )}
          </div>

          {/* Sustainability */}
          <div className="rounded-xl border border-sage-200 bg-forest-50 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="h-5 w-5 text-forest-600" />
              <h2 className="text-sm font-semibold text-ink-900">Sustainability Information</h2>
            </div>
            <p className="text-sm text-ink-600 leading-relaxed">
              This material is sourced from {(material.renewableSource || 'renewable feedstock').toLowerCase()} and carries a sustainability score of {material.sustainabilityScore}/100.
              {material.certifications.length > 0 && ` Certified by ${material.certifications.join(', ')}.`}
            </p>
          </div>

          {/* Buyer Reviews */}
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-ink-900">Buyer Reviews ({reviews.length})</h2>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-ink-700">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {material.rating ? material.rating.toFixed(1) : 'No rating yet'}
              </span>
            </div>
            {reviews.length === 0 ? (
              <p className="text-sm text-ink-500">No reviews yet for this material.</p>
            ) : (
              <div className="space-y-3 mb-5">
                {reviews.map((r) => (
                  <div key={r.id} className="rounded-lg border border-sage-100 bg-sage-50/60 p-3.5">
                    <div className="flex items-center justify-between text-xs text-ink-500">
                      <span className="font-semibold text-ink-800">{r.buyerName}</span>
                      <span className="flex items-center gap-1 font-medium text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {r.rating}/5 · {new Date(r.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-ink-700">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {user?.role === 'buyer' && (
              <form onSubmit={submitReview} className="space-y-3 border-t border-sage-100 pt-4">
                <p className="text-sm font-medium text-ink-900">Write a review</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-ink-500">Rating:</span>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      className={`rounded-md p-1 ${rating >= n ? 'text-amber-400' : 'text-ink-300'}`}
                      aria-label={`Rate ${n} stars`}
                    >
                      <Star className="h-5 w-5 fill-current" />
                    </button>
                  ))}
                </div>
                <Textarea
                  label="Your feedback"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share calorific value consistency, moisture, packaging or delivery feedback..."
                  required
                />
                <Button type="submit" size="sm">Submit Review</Button>
              </form>
            )}
          </div>
        </div>

        {/* Supplier sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5 sticky top-20">
            <h2 className="text-sm font-semibold text-ink-900 mb-4">Supplier Information</h2>
            {supplier ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50">
                    <Building2 className="h-5 w-5 text-forest-600" />
                  </div>
                  <div>
                    <Link to={`/app/suppliers/${supplier.id}`} className="text-sm font-semibold text-ink-900 hover:text-forest-700">{supplier.name}</Link>
                    <div className="mt-0.5"><VerificationBadge status={supplier.verification} /></div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-ink-500 flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {supplier.location}</p>
                  <p className="text-ink-500">{supplier.industry}</p>
                  {supplier.yearsActive && <p className="text-ink-500">{supplier.yearsActive} years active</p>}
                </div>
                <p className="mt-4 text-sm text-ink-600 leading-relaxed line-clamp-3">{supplier.description}</p>
                <Link to={`/app/suppliers/${supplier.id}`}>
                  <Button variant="outline" className="w-full mt-4">View Supplier Profile</Button>
                </Link>
              </>
            ) : (
              <p className="text-sm text-ink-500">Supplier information unavailable.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
