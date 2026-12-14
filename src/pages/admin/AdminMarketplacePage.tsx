import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Store, Eye, Star } from 'lucide-react';
import { listAllMaterials, listReviews, moderateReview, setMaterialStatus } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { formatINR } from '@/utils/format';
import type { Material, Review } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { DataTable, AvailabilityBadge, Badge, SustainabilityScore, VerificationBadge, Button, Tabs, useToast } from '@/components/ui';

export function AdminMarketplacePage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState<'materials' | 'reviews'>('materials');
  const [materials, setMaterials] = useState<Material[]>(() => listAllMaterials());
  const [reviews, setReviews] = useState<Review[]>(() => listReviews());

  const toggleListing = (m: Material) => {
    const next = m.listingStatus === 'active' ? 'inactive' : 'active';
    setMaterialStatus(m.id, next, user?.name ?? 'Admin User');
    setMaterials(listAllMaterials());
    notify('success', `${m.name} marked ${next}.`);
  };

  const setReviewStatus = (id: string, status: Review['status']) => {
    moderateReview(id, status, user?.name ?? 'Admin User');
    setReviews(listReviews());
    notify('success', `Review marked ${status}.`);
  };

  const columns = [
    { key: 'name', header: 'Material', render: (m: Material) => <span className="font-medium text-ink-900">{m.name}</span> },
    { key: 'supplier', header: 'Supplier', render: (m: Material) => <div><p className="text-sm text-ink-700">{m.supplierName}</p><div className="mt-1"><VerificationBadge status={m.supplierVerified ? 'verified' : 'unverified'} /></div></div> },
    { key: 'category', header: 'Category', render: (m: Material) => <span className="text-ink-600">{m.category}</span> },
    { key: 'price', header: 'Price', align: 'right' as const, render: (m: Material) => <span className="font-medium text-ink-900 tabular-nums">{formatINR(m.price)}/{m.uom}</span> },
    { key: 'stock', header: 'Stock', align: 'right' as const, render: (m: Material) => <span className="text-ink-600 tabular-nums">{m.availableStock.toLocaleString()}</span> },
    { key: 'sustainability', header: 'Sustainability', render: (m: Material) => <SustainabilityScore score={m.sustainabilityScore} /> },
    { key: 'availability', header: 'Availability', render: (m: Material) => <AvailabilityBadge availability={m.availability} /> },
    { key: 'listingStatus', header: 'Listing', render: (m: Material) => <Badge variant={m.listingStatus === 'active' ? 'green' : 'gray'}>{m.listingStatus ?? 'active'}</Badge> },
    {
      key: 'actions', header: '', align: 'right' as const,
      render: (m: Material) => (
        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" onClick={() => toggleListing(m)}>
            {m.listingStatus === 'active' ? 'Pause' : 'Activate'}
          </Button>
          <Link to={`/app/marketplace/materials/${m.id}`}><Button variant="ghost" size="sm" leftIcon={<Eye className="h-3.5 w-3.5" />}>View</Button></Link>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Marketplace & Reviews" description="Manage material listings, listing status, and buyer review moderation." breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Marketplace' }]} />
      <Tabs
        tabs={[
          { key: 'materials', label: 'Materials', count: materials.length },
          { key: 'reviews', label: 'Reviews Moderation', count: reviews.length },
        ]}
        active={tab}
        onChange={(k) => setTab(k as 'materials' | 'reviews')}
      />

      {tab === 'materials' ? (
        <div className="mt-4 rounded-xl border border-sage-200 bg-white shadow-soft">
          {materials.length === 0 ? (
            <div className="px-5 py-16 text-center"><Store className="h-10 w-10 text-ink-300 mx-auto mb-3" /><p className="text-sm font-medium text-ink-700">No marketplace materials found</p></div>
          ) : (
            <DataTable columns={columns} data={materials} rowKey={(m) => m.id} />
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-xl border border-sage-200 bg-white p-4 shadow-soft flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-ink-900">{r.materialName}</span>
                  <Badge variant={r.status === 'published' ? 'green' : r.status === 'flagged' ? 'amber' : 'gray'}>{r.status}</Badge>
                </div>
                <p className="text-xs text-ink-500 mt-0.5 flex items-center gap-2">
                  <span>{r.buyerName}</span>
                  <span className="inline-flex items-center gap-0.5 text-amber-600"><Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {r.rating}/5</span>
                </p>
                <p className="mt-1.5 text-sm text-ink-700">{r.comment}</p>
              </div>
              <div className="flex gap-2">
                {r.status !== 'published' && <Button size="sm" variant="outline" onClick={() => setReviewStatus(r.id, 'published')}>Publish</Button>}
                {r.status !== 'hidden' && <Button size="sm" variant="ghost" onClick={() => setReviewStatus(r.id, 'hidden')}>Hide</Button>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
