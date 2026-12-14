import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, ShieldCheck, Factory, Star, Search } from 'lucide-react';
import { fetchSuppliers } from '@/api';
import type { Organization } from '@/types';
import { VerificationBadge, LoadingSkeleton } from '@/components/ui';
import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { images } from '@/data/images';

const hubStates = [
  { city: 'Ludhiana', state: 'Punjab', focus: 'Briquettes & Wood Pellets' },
  { city: 'Nashik', state: 'Maharashtra', focus: 'Parali & Cotton Stalks' },
  { city: 'Ahmedabad', state: 'Gujarat', focus: 'Bio-CNG & Biodiesel' },
  { city: 'Hubballi', state: 'Karnataka', focus: 'FSC Wood Chips' },
  { city: 'Indore', state: 'Madhya Pradesh', focus: 'Biochar & Compost' },
  { city: 'Trichy', state: 'Tamil Nadu', focus: 'Bagasse & Coconut Husk' },
];

export function PublicSuppliersPage() {
  const [suppliers, setSuppliers] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'verified' | 'pending'>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchSuppliers().then((s) => {
      setSuppliers(s);
      setLoading(false);
    });
  }, []);

  const visible = suppliers.filter((s) => {
    if (filter !== 'all' && s.verification !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.industry.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const verifiedCount = suppliers.filter((s) => s.verification === 'verified').length;

  return (
    <div className="bg-white">
      {/* Split Architectural Hero */}
      <section className="bg-blueprint-iso relative overflow-hidden py-16 text-white lg:py-20">
        <img src={images.factory} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F2B57F]">
              Verified Indian Producer Network
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              Associated Biomass & Biofuel Suppliers
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-forest-100/90">
              Click any supplier profile to inspect how they are associated with EcoSource — including plant capacities, GST/MSME compliance documents, BIS & SATAT certifications, and active supply catalog.
            </p>
            <div className="mt-7 flex flex-wrap gap-6 border-t border-white/15 pt-5">
              <div>
                <p className="font-display text-3xl font-bold text-[#F2B57F]"><Counter value={verifiedCount} /></p>
                <p className="text-xs text-forest-100">Verified producers</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-white"><Counter value={suppliers.length} /></p>
                <p className="text-xs text-forest-100">Total associated orgs</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-white">6+</p>
                <p className="text-xs text-forest-100">Indian supply states</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md shadow-pop">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F2B57F] mb-3">
                Active Production Hubs Across India
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {hubStates.map((h) => (
                  <button
                    key={h.city}
                    type="button"
                    onClick={() => setSearch(h.state)}
                    className="rounded-xl border border-white/15 bg-white/5 p-3 text-left transition hover:border-[#E77817] hover:bg-white/15"
                  >
                    <p className="text-xs font-bold text-white">{h.city}, {h.state}</p>
                    <p className="mt-1 text-[11px] text-forest-100/80">{h.focus}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Supplier Directory */}
      <section className="sec-tint py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sage-200 bg-white p-4 shadow-soft">
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: `All Suppliers (${suppliers.length})` },
                { key: 'verified', label: `Verified (${verifiedCount})` },
                { key: 'pending', label: `Pending Review (${suppliers.filter((s) => s.verification === 'pending').length})` },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setFilter(t.key as typeof filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    filter === t.key ? 'bg-forest-700 text-white' : 'bg-sage-50 text-ink-700 hover:bg-sage-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by name, state or feedstock..."
                className="h-9 w-full rounded-lg border border-sage-200 pl-9 pr-3 text-sm focus:border-forest-500 focus:outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid gap-5 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-52 w-full" />)}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {visible.map((s, idx) => (
                <Reveal key={s.id} delay={idx * 45}>
                  <Link
                    to={`/suppliers/${s.id}`}
                    className="sp-card group flex h-full flex-col overflow-hidden p-0"
                  >
                    <div className="relative h-48 overflow-hidden bg-forest-900">
                      {s.image ? (
                        <img
                          src={s.image}
                          alt={s.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center"><Factory className="h-10 w-10 text-forest-200" /></div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <div className="absolute left-4 top-4">
                        <VerificationBadge status={s.verification} />
                      </div>
                      {s.rating && (
                        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {s.rating}
                        </div>
                      )}
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <h2 className="text-lg font-bold leading-snug group-hover:text-[#F2B57F] transition-colors">{s.name}</h2>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-white/85">
                          <MapPin className="h-3.5 w-3.5 text-[#F2B57F]" /> {s.location} · {s.industry}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="line-clamp-3 text-sm leading-relaxed text-ink-600">{s.description}</p>
                        {s.certifications && s.certifications.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {s.certifications.slice(0, 3).map((c) => (
                              <span key={c.id} className="rounded-md bg-forest-50 px-2 py-0.5 text-[11px] font-medium text-forest-800">
                                {c.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-sage-100 pt-3 text-xs">
                        <span className="font-medium text-ink-500">
                          {s.materialsCount} active listings · {s.yearsActive ? `${s.yearsActive} yrs` : 'Registered'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-forest-700 group-hover:text-[#E77817]">
                          View Association & Catalog <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-12 bg-blueprint-iso rounded-2xl p-8 text-center text-white">
            <ShieldCheck className="mx-auto mb-3 h-8 w-8 text-[#F2B57F]" />
            <h2 className="font-display text-2xl font-semibold">Become an associated supplier</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-forest-100/90">
              Submit your GST, plant capacity, and feedstock catalog to receive qualified RFQs from industrial buyers across India.
            </p>
            <Link to="/register?role=supplier" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#cf6710]">
              Register as Supplier <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
