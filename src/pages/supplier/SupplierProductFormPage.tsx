import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ImagePlus, Trash2 } from 'lucide-react';
import { getMaterial, getSupplier, listCategories, saveMaterial } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, Input, Select, Textarea, useToast } from '@/components/ui';
import type { Material } from '@/types';

export function SupplierProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const existing = id ? getMaterial(id) : undefined;
  const org = user?.organizationId ? getSupplier(user.organizationId) : undefined;
  const categories = listCategories();

  const [name, setName] = useState(existing?.name ?? '');
  const [category, setCategory] = useState(existing?.category ?? (categories[0]?.name ?? ''));
  const [location, setLocation] = useState(existing?.location ?? '');
  const [price, setPrice] = useState(existing ? String(existing.price) : '');
  const [uom, setUom] = useState(existing?.uom ?? 'MT');
  const [moq, setMoq] = useState(existing ? String(existing.moq) : '');
  const [availableStock, setAvailableStock] = useState(existing ? String(existing.availableStock) : '');
  const [pricingType, setPricingType] = useState<Material['pricingType']>(existing?.pricingType ?? 'spot');
  const [availability, setAvailability] = useState<Material['availability']>(existing?.availability ?? 'in-stock');
  const [listingStatus, setListingStatus] = useState<NonNullable<Material['listingStatus']>>(existing?.listingStatus ?? 'active');
  const [leadTime, setLeadTime] = useState(existing?.leadTime ?? '');
  const [grade, setGrade] = useState(existing?.grade ?? '');
  const [renewableSource, setRenewableSource] = useState(existing?.renewableSource ?? '');
  const [certificationsText, setCertificationsText] = useState(existing?.certifications.join(', ') ?? '');
  const [sustainabilityScore, setSustainabilityScore] = useState(existing?.sustainabilityScore ? String(existing.sustainabilityScore) : '');
  const [composition, setComposition] = useState(existing?.composition ?? '');
  const [moisture, setMoisture] = useState(existing?.moisture ?? '');
  const [density, setDensity] = useState(existing?.density ?? '');
  const [packaging, setPackaging] = useState(existing?.packaging ?? '');
  const [calorificValue, setCalorificValue] = useState(existing?.calorificValue ?? '');
  const [ashContent, setAshContent] = useState(existing?.ashContent ?? '');
  const [deliveryAvailable, setDeliveryAvailable] = useState(existing?.deliveryAvailable ?? false);
  const [description, setDescription] = useState(existing?.description ?? '');
  const [images, setImages] = useState<string[]>(existing?.images ?? []);
  const [imageUrlInput, setImageUrlInput] = useState('');

  if (isEdit && (!existing || (user?.organizationId && existing.supplierId !== user.organizationId))) {
    return (
      <div className="rounded-xl border border-sage-200 bg-white p-8 text-center">
        <p className="text-sm text-ink-600">Product not found for your supplier organization.</p>
        <Link to="/app/supplier/products" className="mt-3 inline-block text-sm font-medium text-forest-700">Back to products</Link>
      </div>
    );
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result ?? '');
        if (result) setImages((prev) => [...prev, result]);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const addImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed]);
    setImageUrlInput('');
  };

  const removeImage = (idx: number) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!name.trim() || !category.trim() || !price || Number(price) <= 0) {
      notify('error', 'Please fill product name, category, and a valid price.');
      return;
    }

    const parsedCerts = certificationsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    saveMaterial(
      {
        id: existing?.id,
        supplierId: user.organizationId ?? '',
        supplierName: user.organizationName ?? org?.name ?? user.name,
        supplierVerified: org?.verification === 'verified',
        name: name.trim(),
        category: category.trim(),
        location: location.trim(),
        price: Number(price),
        uom: uom.trim(),
        moq: Number(moq) || 1,
        availableStock: Number(availableStock) || 0,
        pricingType,
        availability,
        listingStatus,
        leadTime: leadTime.trim(),
        grade: grade.trim(),
        renewableSource: renewableSource.trim(),
        certifications: parsedCerts,
        sustainabilityScore: sustainabilityScore.trim() ? Number(sustainabilityScore) : 0,
        composition: composition.trim() || undefined,
        moisture: moisture.trim() || undefined,
        density: density.trim() || undefined,
        packaging: packaging.trim() || undefined,
        calorificValue: calorificValue.trim() || undefined,
        ashContent: ashContent.trim() || undefined,
        deliveryAvailable,
        description: description.trim() || undefined,
        images: [...images],
      },
      user.name
    );

    notify('success', isEdit ? 'Product updated.' : 'Product created.');
    navigate('/app/supplier/products');
  };

  return (
    <div>
      <PageHeader
        title={isEdit ? `Edit ${existing?.name}` : 'Add New Product'}
        description="Only the specifications and images you enter below are saved to the listing."
        breadcrumb={[
          { label: 'Dashboard', to: '/app/supplier/dashboard' },
          { label: 'Products', to: '/app/supplier/products' },
          { label: isEdit ? 'Edit' : 'New' },
        ]}
        actions={
          <Link to="/app/supplier/products">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back</Button>
          </Link>
        }
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Commercial details */}
        <section className="rounded-xl border border-sage-200 bg-white p-6 shadow-soft space-y-4">
          <h2 className="text-sm font-semibold text-ink-900">Commercial Details</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input label="Product name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Groundnut Shell Briquettes 90mm" required className="sm:col-span-2" />
            <Select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={categories.map((c) => ({ value: c.name, label: c.name }))}
            />
            <Input label="Price (INR)" type="number" min="1" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="9200" required />
            <Select
              label="Unit of measure (UOM)"
              value={uom}
              onChange={(e) => setUom(e.target.value)}
              options={[
                { value: 'MT', label: 'MT (Metric Tonne)' },
                { value: 'KL', label: 'KL (Kilolitre)' },
                { value: 'kg', label: 'kg' },
                { value: 'Bags', label: 'Bags' },
              ]}
            />
            <Input label="Minimum order quantity (MOQ)" type="number" min="1" value={moq} onChange={(e) => setMoq(e.target.value)} placeholder="20" required />
            <Input label="Available stock" type="number" min="0" value={availableStock} onChange={(e) => setAvailableStock(e.target.value)} placeholder="1500" required />
            <Input label="Dispatch / plant location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Ludhiana, Punjab" required />
            <Input label="Lead time" value={leadTime} onChange={(e) => setLeadTime(e.target.value)} placeholder="e.g. 10 days" />
            <Select
              label="Pricing type"
              value={pricingType}
              onChange={(e) => setPricingType(e.target.value as Material['pricingType'])}
              options={[
                { value: 'spot', label: 'Spot' },
                { value: 'contract', label: 'Contract' },
              ]}
            />
            <Select
              label="Availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value as Material['availability'])}
              options={[
                { value: 'in-stock', label: 'In stock' },
                { value: 'limited', label: 'Limited' },
                { value: 'backorder', label: 'Backorder' },
              ]}
            />
            <Select
              label="Listing status"
              value={listingStatus}
              onChange={(e) => setListingStatus(e.target.value as NonNullable<Material['listingStatus']>)}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'draft', label: 'Draft' },
                { value: 'inactive', label: 'Inactive' },
              ]}
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-ink-700 pt-1">
            <input type="checkbox" checked={deliveryAvailable} onChange={(e) => setDeliveryAvailable(e.target.checked)} />
            Supplier delivery coordination available
          </label>
          <Textarea
            label="Product description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe application, boiler compatibility, or origin..."
          />
        </section>

        {/* Technical specs */}
        <section className="rounded-xl border border-sage-200 bg-white p-6 shadow-soft space-y-4">
          <h2 className="text-sm font-semibold text-ink-900">Technical Specifications</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input label="Grade" value={grade} onChange={(e) => setGrade(e.target.value)} placeholder="e.g. Grade A" />
            <Input label="Renewable source" value={renewableSource} onChange={(e) => setRenewableSource(e.target.value)} placeholder="e.g. Mustard husk" />
            <Input label="Composition" value={composition} onChange={(e) => setComposition(e.target.value)} placeholder="e.g. 100% mustard husk" />
            <Input label="Moisture" value={moisture} onChange={(e) => setMoisture(e.target.value)} placeholder="e.g. < 9%" />
            <Input label="Calorific value" value={calorificValue} onChange={(e) => setCalorificValue(e.target.value)} placeholder="e.g. 3,900 kcal/kg" />
            <Input label="Ash content" value={ashContent} onChange={(e) => setAshContent(e.target.value)} placeholder="e.g. < 5%" />
            <Input label="Density" value={density} onChange={(e) => setDensity(e.target.value)} placeholder="e.g. 700 kg/m³" />
            <Input label="Packaging" value={packaging} onChange={(e) => setPackaging(e.target.value)} placeholder="e.g. 50 kg bags" />
            <Input label="Sustainability score (0-100)" type="number" min="0" max="100" value={sustainabilityScore} onChange={(e) => setSustainabilityScore(e.target.value)} placeholder="88" />
            <Input label="Certifications (comma-separated)" value={certificationsText} onChange={(e) => setCertificationsText(e.target.value)} placeholder="BIS, ISO 9001" className="sm:col-span-2 lg:col-span-3" />
          </div>
        </section>

        {/* Product images */}
        <section className="rounded-xl border border-sage-200 bg-white p-6 shadow-soft space-y-4">
          <h2 className="text-sm font-semibold text-ink-900">Product Images</h2>
          <p className="text-xs text-ink-500">Upload photos from your device or paste image URLs. Leave empty if no images are available.</p>

          <div className="flex flex-wrap items-end gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sage-200 bg-sage-50 px-4 py-2 text-sm font-medium text-ink-800 hover:bg-sage-100">
              <ImagePlus className="h-4 w-4 text-forest-700" />
              <span>Upload images</span>
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleFileUpload} />
            </label>
            <div className="flex flex-1 min-w-[240px] gap-2">
              <Input
                placeholder="https://... image URL"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
              />
              <Button type="button" variant="outline" onClick={addImageUrl}>Add URL</Button>
            </div>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {images.map((src, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-lg border border-sage-200">
                  <img src={src} alt={`Upload ${idx + 1}`} className="h-28 w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    aria-label="Remove image"
                    className="absolute right-1.5 top-1.5 rounded-md bg-white/90 p-1 text-red-600 shadow hover:bg-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="flex justify-end gap-3">
          <Link to="/app/supplier/products"><Button type="button" variant="outline">Cancel</Button></Link>
          <Button type="submit">{isEdit ? 'Save Changes' : 'Create Product'}</Button>
        </div>
      </form>
    </div>
  );
}
