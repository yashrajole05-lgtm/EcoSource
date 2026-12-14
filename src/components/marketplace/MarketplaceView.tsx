import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal, Store, RotateCcw, GitCompare } from 'lucide-react';
import { fetchMaterials } from '@/api';
import { listCategories, getCompare, toggleCompare, platformStats } from '@/data/store';
import type { Material } from '@/types';
import { ProductCard } from './ProductCard';
import { SearchInput, Select, EmptyState, LoadingSkeleton, Button } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';

interface Props {
  detailBase: string;
  supplierBase?: string;
  quoteTo?: string;
  publicMode?: boolean;
}

export function MarketplaceView({ detailBase, supplierBase, quoteTo, publicMode }: Props) {
  const { user } = useAuth();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [pricingType, setPricingType] = useState('all');
  const [availability, setAvailability] = useState('all');
  const [supplierVerified, setSupplierVerified] = useState('all');
  const [sort, setSort] = useState('newest');
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [suggestOpen, setSuggestOpen] = useState(false);
  const compareKey = user?.id ?? 'guest';
  const [compared, setCompared] = useState<string[]>(() => getCompare(compareKey));
  const categories = listCategories();
  const stats = platformStats();

  useEffect(() => {
    setLoading(true);
    fetchMaterials({
      search,
      category: category === 'All' ? undefined : category,
      pricingType,
      availability,
      supplierVerified,
      sort,
      location: location || undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    }).then((m) => {
      setMaterials(m);
      setLoading(false);
    });
  }, [search, category, pricingType, availability, supplierVerified, sort, location, minPrice, maxPrice]);

  const suggestions = useMemo(() => {
    if (!search.trim()) return [];
    return materials.slice(0, 5);
  }, [materials, search]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setPricingType('all');
    setAvailability('all');
    setSupplierVerified('all');
    setSort('newest');
    setLocation('');
    setMinPrice('');
    setMaxPrice('');
  };

  const onCompare = (id: string) => setCompared(toggleCompare(compareKey, id));
  const resolvedSupplierBase = supplierBase ?? (publicMode ? '/suppliers' : '/app/suppliers');

  return (
    <div>
      {/* Executive Exchange Header */}
      <div className={`bg-blueprint-iso relative overflow-hidden text-white ${publicMode ? '' : 'rounded-2xl mb-6 shadow-card'}`}>
        <div className={`${publicMode ? 'mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14' : 'px-6 py-9 sm:px-10'}`}>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2B57F]">
                B2B Biomass & Biofuel Exchange
              </span>
              <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                Industrial Feedstock Marketplace
              </h1>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-forest-100/90">
                Inspect calorific values, moisture limits, MOQ, and verified Indian producer stock in INR before issuing an RFQ.
              </p>

              <div className="relative mt-6 max-w-xl">
                <SearchInput
                  placeholder="Search briquettes, pellets, parali, supplier, city..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setSuggestOpen(true); }}
                  onFocus={() => setSuggestOpen(true)}
                />
                {suggestOpen && suggestions.length > 0 && search && (
                  <div className="absolute z-20 mt-1.5 w-full rounded-xl border border-sage-200 bg-white p-2 text-ink-800 shadow-pop">
                    {suggestions.map((s) => (
                      <Link
                        key={s.id}
                        to={`${detailBase}/${s.id}`}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-sage-50"
                        onClick={() => setSuggestOpen(false)}
                      >
                        <span className="font-medium text-ink-900">{s.name}</span>
                        <span className="text-xs text-ink-400">{s.category}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">{stats.products}</p>
                <p className="mt-0.5 text-xs text-forest-100">Active SKUs</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-[#F2B57F]">{stats.verifiedSuppliers}</p>
                <p className="mt-0.5 text-xs text-forest-100">Verified Mills</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">{categories.length}</p>
                <p className="mt-0.5 text-xs text-forest-100">Categories</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pill Strip + Results Grid */}
      <div className={publicMode ? 'sec-tint py-10' : ''}>
        <div className={publicMode ? 'mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8' : ''}>
          {/* Crisp Category Pills */}
          <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            <button
              type="button"
              onClick={() => setCategory('All')}
              className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                category === 'All'
                  ? 'bg-forest-800 text-white shadow-soft'
                  : 'border border-sage-200 bg-white text-ink-700 hover:border-forest-300'
              }`}
            >
              All Feedstocks
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.name)}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  category === c.name
                    ? 'bg-forest-800 text-white shadow-soft'
                    : 'border border-sage-200 bg-white text-ink-700 hover:border-forest-300'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Enterprise Filter Rail */}
            <aside className="lg:col-span-3">
              <div className="sticky top-24 rounded-2xl border border-sage-200 bg-white p-5 shadow-soft">
                <div className="mb-4 flex items-center justify-between border-b border-sage-100 pb-3">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 text-forest-700" />
                    <h2 className="text-sm font-bold text-ink-900">Procurement Filters</h2>
                  </div>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-500 hover:text-forest-700"
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>

                <div className="space-y-4">
                  <Select
                    label="Pricing model"
                    value={pricingType}
                    onChange={(e) => setPricingType(e.target.value)}
                    options={[{ value: 'all', label: 'All pricing' }, { value: 'contract', label: 'Long-term contract' }, { value: 'spot', label: 'Spot order' }]}
                  />
                  <Select
                    label="Availability"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    options={[{ value: 'all', label: 'All stock states' }, { value: 'in-stock', label: 'In stock' }, { value: 'limited', label: 'Limited stock' }, { value: 'backorder', label: 'Backorder' }]}
                  />
                  <Select
                    label="Supplier verification"
                    value={supplierVerified}
                    onChange={(e) => setSupplierVerified(e.target.value)}
                    options={[{ value: 'all', label: 'All suppliers' }, { value: 'verified', label: 'Verified only' }]}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block text-xs font-medium text-ink-700">
                      Min INR
                      <input
                        type="number"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        placeholder="0"
                        className="mt-1 h-9 w-full rounded-lg border border-sage-200 px-2.5 text-sm"
                      />
                    </label>
                    <label className="block text-xs font-medium text-ink-700">
                      Max INR
                      <input
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        placeholder="80000"
                        className="mt-1 h-9 w-full rounded-lg border border-sage-200 px-2.5 text-sm"
                      />
                    </label>
                  </div>
                  <label className="block text-xs font-medium text-ink-700">
                    Dispatch state / city
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Punjab, Gujarat"
                      className="mt-1 h-9 w-full rounded-lg border border-sage-200 px-3 text-sm"
                    />
                  </label>
                  <Select
                    label="Sort by"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    options={[
                      { value: 'newest', label: 'Newest listed' },
                      { value: 'price', label: 'Price: Low to High' },
                      { value: 'price-desc', label: 'Price: High to Low' },
                      { value: 'sustainability', label: 'Sustainability score' },
                      { value: 'rating', label: 'Buyer rating' },
                    ]}
                  />
                </div>
              </div>
            </aside>

            {/* Results Column */}
            <div className="lg:col-span-9">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sage-200 bg-white px-4 py-2.5 shadow-soft">
                <p className="text-sm font-medium text-ink-700">
                  {loading ? 'Loading catalog...' : `${materials.length} verified listing${materials.length === 1 ? '' : 's'}`}
                  {category !== 'All' ? <span className="text-ink-400"> · {category}</span> : null}
                </p>
                <div className="flex items-center gap-2">
                  {compared.length > 0 && (
                    <Link to={publicMode ? '/compare' : '/app/compare'}>
                      <Button size="sm" variant="secondary" leftIcon={<GitCompare className="h-3.5 w-3.5" />}>
                        Compare ({compared.length})
                      </Button>
                    </Link>
                  )}
                  <div className="flex rounded-lg border border-sage-200 p-0.5">
                    <button
                      onClick={() => setView('grid')}
                      className={`rounded-md p-1.5 ${view === 'grid' ? 'bg-forest-700 text-white' : 'text-ink-500 hover:text-ink-800'}`}
                      aria-label="Grid view"
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setView('list')}
                      className={`rounded-md p-1.5 ${view === 'list' ? 'bg-forest-700 text-white' : 'text-ink-500 hover:text-ink-800'}`}
                      aria-label="List view"
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => <LoadingSkeleton key={i} className="h-72 w-full rounded-2xl" />)}
                </div>
              ) : materials.length === 0 ? (
                <div className="rounded-2xl border border-sage-200 bg-white p-6">
                  <EmptyState
                    icon={Store}
                    title="No matching materials"
                    description="Try clearing filters or broadening your INR price range."
                    action={{ label: 'Reset filters', onClick: resetFilters }}
                  />
                </div>
              ) : view === 'grid' ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {materials.map((m) => (
                    <ProductCard
                      key={m.id}
                      material={m}
                      detailTo={`${detailBase}/${m.id}`}
                      supplierTo={`${resolvedSupplierBase}/${m.supplierId}`}
                      quoteTo={quoteTo ?? (publicMode ? '/login' : `/app/rfqs/new?material=${m.id}`)}
                      onCompare={() => onCompare(m.id)}
                      compared={compared.includes(m.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {materials.map((m) => (
                    <ProductCard
                      key={m.id}
                      material={m}
                      list
                      detailTo={`${detailBase}/${m.id}`}
                      supplierTo={`${resolvedSupplierBase}/${m.supplierId}`}
                      quoteTo={quoteTo ?? (publicMode ? '/login' : `/app/rfqs/new?material=${m.id}`)}
                      onCompare={() => onCompare(m.id)}
                      compared={compared.includes(m.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
