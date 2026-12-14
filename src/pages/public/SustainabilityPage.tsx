import { Link } from 'react-router-dom';
import { Leaf, Recycle, BarChart3, ShieldCheck, Sprout, TrendingDown, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { images } from '@/data/images';
import { listMaterials } from '@/data/store';

export function SustainabilityPage() {
  const materials = listMaterials();
  const avgScore = materials.length
    ? Math.round(materials.reduce((s, m) => s + m.sustainabilityScore, 0) / materials.length)
    : 88;

  return (
    <div className="bg-white">
      {/* Split Visual Hero */}
      <section className="bg-blueprint-iso relative overflow-hidden py-16 text-white lg:py-20">
        <img src={images.fields} alt="Agricultural residue fields" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F2B57F]">
              <Leaf className="h-3.5 w-3.5" /> Sustainability & Scope 3 ESG
            </div>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              Sustainability embedded in every biomass transaction
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest-100/90">
              EcoSource verifies feedstock origin, tracks parali stubble-burning diversion, and surfaces Indian certifications so procurement teams meet coal-replacement and ESG targets with real audit data.
            </p>
            <div className="mt-7 flex flex-wrap gap-6 border-t border-white/15 pt-5">
              <div>
                <p className="font-display text-3xl font-bold text-[#F2B57F]"><Counter value={avgScore} suffix="/100" /></p>
                <p className="text-xs text-forest-100">Avg catalog ESG score</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-white"><Counter value={materials.length} /></p>
                <p className="text-xs text-forest-100">Verified feedstocks</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm shadow-pop">
              <img src={images.fields} alt="Sustainable biomass fields" className="h-64 w-full rounded-xl object-cover" />
              <div className="mt-2 rounded-xl bg-black/35 px-4 py-3 text-xs text-forest-50">
                <p className="font-semibold text-[#F2B57F]">Stubble-to-Boiler Circularity</p>
                <p className="mt-0.5 text-white/85">Connecting paddy straw & groundnut shell aggregators directly with industrial steam boilers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Feedstock Impact Cards */}
      <section className="sec-light py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Circular Supply Chains</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-ink-900">Three Pillars of Indian Bio-Circularity</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                img: images.straw,
                tag: 'Parali Diversion',
                title: 'Crop Residue Recovery',
                desc: 'Paddy straw and cotton stalk bales replace open-field burning with baled industrial fuel for co-firing boilers.',
              },
              {
                img: images.energy,
                tag: 'SATAT Bio-CNG',
                title: 'Clean Industrial Fuels',
                desc: 'BIS-compliant bio-CNG cascades and used-oil B100 biodiesel reduce furnace oil and diesel emissions.',
              },
              {
                img: images.compost,
                tag: 'Carbon Sequestration',
                title: 'Biochar & Organic Inputs',
                desc: 'Jaivik India certified biochar and vermicompost lock carbon into soil and reduce synthetic fertilizer load.',
              },
            ].map((card, idx) => (
              <Reveal key={card.title} delay={idx * 60}>
                <article className="sp-card group overflow-hidden p-0 h-full">
                  <div className="relative h-44 overflow-hidden">
                    <img src={card.img} alt={card.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute left-3.5 top-3.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-[#F2B57F] backdrop-blur-sm">
                      {card.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-ink-900">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{card.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ESG Framework Grid */}
      <section className="sec-tint py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              { icon: Sprout, title: 'Renewable Source Traceability', desc: 'Every material links directly to its agricultural, forestry, or organic origin for Scope 3 supplier disclosure.' },
              { icon: ShieldCheck, title: 'Verified Indian & Global Standards', desc: 'Tracks BIS, MNRE, SATAT Empanelled, FSC, ISO 14001, and Jaivik India certifications with expiry monitoring.' },
              { icon: BarChart3, title: 'Side-by-Side Sustainability Scoring', desc: 'Compare feedstocks on sustainability score (0–100), calorific value, and ash content before awarding RFQs.' },
              { icon: Recycle, title: 'Biogas & Methane Capture', desc: 'Dedicated biogas advisory and project tracking converts dairy, canteen, and press mud waste into captive clean fuel.' },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 45}>
                <div className="sp-card h-full">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-ink-900">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 bg-aurora-dark rounded-2xl p-8 text-white lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B57F]">ESG & Audit Readiness</p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">How EcoSource supports your ESG reporting</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { label: 'Scope 3 Origin Logs', desc: 'Trace renewable feedstock origin from farm hub to boiler yard.' },
                { label: 'Certification Compliance', desc: 'Maintain timestamped verification and certificate records.' },
                { label: 'Coal Replacement Metrics', desc: 'Compare calorific value and ash content across biomass inputs.' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <TrendingDown className="mb-2.5 h-5 w-5 text-[#F2B57F]" />
                  <p className="text-sm font-bold text-white">{item.label}</p>
                  <p className="mt-1.5 text-sm text-forest-100/90">{item.desc}</p>
                </div>
              ))}
            </div>
            <Link to="/materials" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#cf6710]">
              Browse Sustainable Feedstocks <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
