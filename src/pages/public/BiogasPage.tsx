import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Flame } from 'lucide-react';
import { listBiogasGuides } from '@/data/store';
import { images } from '@/data/images';
import { useAuth } from '@/context/AuthContext';
import { Reveal } from '@/components/ui/Reveal';

const faqs = [
  { q: 'Who can request a biogas installation?', a: 'Registered buyers can submit installation requests from the biogas workspace. Public visitors can review guides and estimate plant capacity first.' },
  { q: 'Which feedstocks are commonly used in India?', a: 'Cattle dung, poultry litter, press mud, food waste and selected crop residues are widely used, depending on plant type and location.' },
  { q: 'How is progress tracked?', a: 'After submission, admin reviews the request, assigns personnel and records progress percentage with timestamped project updates.' },
];

const FEEDSTOCKS = [
  { key: 'dung', label: 'Cattle Dung', gasPerKg: 0.04, recommendation: 'Fixed-dome / Floating-drum (Farm & Dairy)' },
  { key: 'food', label: 'Canteen / Food Waste', gasPerKg: 0.09, recommendation: 'Prefabricated Commercial Kitchen Digester' },
  { key: 'pressmud', label: 'Sugar Press Mud / Agri-Residue', gasPerKg: 0.075, recommendation: 'Industrial CSTR / Bio-CNG (CBG) Plant' },
  { key: 'poultry', label: 'Poultry Litter', gasPerKg: 0.065, recommendation: 'High-Solids Digester with Scrubbing' },
] as const;

export function BiogasPage() {
  const { user } = useAuth();
  const guides = listBiogasGuides();
  const ctaTo = user ? (user.role === 'admin' ? '/app/admin/biogas' : '/app/biogas') : '/login';

  const [feedstockKey, setFeedstockKey] = useState<(typeof FEEDSTOCKS)[number]['key']>('dung');
  const [dailyKg, setDailyKg] = useState(1000);
  const selected = FEEDSTOCKS.find((f) => f.key === feedstockKey) ?? FEEDSTOCKS[0];
  const estimatedGas = Math.round(dailyKg * selected.gasPerKg);
  const recommendedVolume = Math.max(1, Math.round(estimatedGas * 1.15));

  return (
    <div className="bg-white">
      {/* Split Architectural Hero with Framed Image */}
      <section className="bg-blueprint-iso relative overflow-hidden py-16 text-white lg:py-22">
        <img src={images.biogas} alt="Renewable biogas facility" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F2B57F]">
              <Flame className="h-3.5 w-3.5" /> Biogas & Bio-CNG Services
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              From feedstock sizing to tracked plant commissioning
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest-100/90">
              Practical guidance for Indian dairies, commercial kitchens, and industrial CBG projects — connected directly to EcoSource’s installation approval and progress tracker.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={ctaTo} className="inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#cf6710]">
                Request Installation <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#estimator" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
                Estimate Plant Size
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm shadow-pop">
              <img src={images.biogas} alt="Biogas digester plant" className="h-64 w-full rounded-xl object-cover" />
              <div className="mt-2 grid grid-cols-3 gap-2 rounded-xl bg-black/30 p-3 text-center text-xs">
                <div>
                  <p className="font-display text-lg font-bold text-[#F2B57F]">1–200 m³</p>
                  <p className="text-forest-100/80">Farm & Kitchen</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">IS 16087</p>
                  <p className="text-forest-100/80">Bio-CNG Standard</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">0–100%</p>
                  <p className="text-forest-100/80">Live Tracking</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Feedstock-to-Capacity Estimator */}
      <section className="sec-light py-14" id="estimator">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-2xl border border-sage-200 bg-[#F7FAF9] p-6 shadow-card lg:grid-cols-12 lg:p-8">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-forest-700">
                  <Calculator className="h-4 w-4" /> Interactive Sizing Estimator
                </div>
                <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
                  Estimate Daily Biogas Yield & Digester Capacity
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {FEEDSTOCKS.map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setFeedstockKey(f.key)}
                      className={`rounded-xl border p-3.5 text-left text-sm transition ${
                        feedstockKey === f.key
                          ? 'border-forest-600 bg-forest-50 font-semibold text-forest-900 ring-2 ring-forest-200'
                          : 'border-sage-200 bg-white text-ink-700 hover:border-forest-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div>
                  <div className="flex justify-between text-sm font-medium text-ink-800 mb-2">
                    <span>Daily feedstock available</span>
                    <span className="font-bold text-forest-700">{dailyKg.toLocaleString('en-IN')} kg / day</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={15000}
                    step={100}
                    value={dailyKg}
                    onChange={(e) => setDailyKg(Number(e.target.value))}
                    className="w-full accent-forest-700"
                  />
                  <div className="mt-1 flex justify-between text-xs text-ink-400">
                    <span>100 kg/day</span>
                    <span>5,000 kg/day</span>
                    <span>15,000 kg/day (15 TPD)</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-blueprint-iso p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F2B57F]">Indicative Output</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                    <p className="text-xs text-forest-100">Estimated Biogas</p>
                    <p className="mt-1 font-display text-3xl font-bold text-[#F2B57F]">{estimatedGas.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-forest-200">m³ / day</p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                    <p className="text-xs text-forest-100">Digester Size</p>
                    <p className="mt-1 font-display text-3xl font-bold text-white">{recommendedVolume.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-forest-200">m³ capacity</p>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-white/15 bg-white/10 p-4 text-xs">
                  <p className="text-forest-200">Recommended configuration</p>
                  <p className="mt-1 text-sm font-semibold text-white">{selected.recommendation}</p>
                </div>
                <Link
                  to={ctaTo}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#E77817] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#cf6710]"
                >
                  Submit Installation Request <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="sec-tint py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Engineering Knowledge Base</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-ink-900">Biogas Guides & Field Manuals</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <Reveal key={g.id} delay={i * 50}>
                <article className="sp-card group flex h-full flex-col overflow-hidden p-0">
                  <div className="relative h-48 overflow-hidden">
                    <img src={g.image} alt={g.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                      <BookOpen className="h-3 w-3 text-[#F2B57F]" /> {g.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-ink-900">{g.title}</h3>
                    <p className="mt-2 text-sm font-medium text-forest-800">{g.summary}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-600">{g.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Approval Workflow + FAQs */}
      <section className="sec-light py-14">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Project Governance</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900">How Biogas Requests Progress</h2>
            <div className="mt-6 space-y-3">
              {[
                ['01', 'Buyer submits plant type, capacity & land info'],
                ['02', 'Admin team reviews site & approves feasibility'],
                ['03', 'EcoSource assigns project engineer & milestones'],
                ['04', 'Live progress % & commissioning notes tracked'],
              ].map(([num, label]) => (
                <div key={num} className="flex items-center gap-3 rounded-xl border border-sage-200 bg-sage-50/50 p-3.5 text-sm font-medium text-ink-800">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FDEEE3] text-xs font-bold text-[#A9560F]">{num}</span>
                  <span>{label}</span>
                  <CheckCircle2 className="ml-auto h-4 w-4 text-forest-600" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-ink-900 mb-4">Frequently asked questions</h3>
            <div className="divide-y divide-sage-200 rounded-2xl border border-sage-200 bg-white shadow-soft">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink-900">
                    <span>{f.q}</span>
                    <span className="text-ink-500 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
