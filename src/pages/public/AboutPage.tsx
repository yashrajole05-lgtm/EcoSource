import { Link } from 'react-router-dom';
import { Leaf, Target, Users, ShieldCheck, BarChart3, Truck, ArrowRight } from 'lucide-react';
import { platformStats } from '@/data/store';
import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { images } from '@/data/images';

export function AboutPage() {
  const stats = platformStats();
  return (
    <div className="bg-white">
      {/* Split Architectural Hero */}
      <section className="bg-blueprint-iso relative overflow-hidden py-16 text-white lg:py-20">
        <img src={images.plant} alt="Renewable energy operations" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F2B57F]">
              <Leaf className="h-3.5 w-3.5" /> About EcoSource
            </div>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              Digital Infrastructure for India’s Green Energy Supply Chain
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest-100/90">
              EcoSource connects industrial buyers, verified biomass & agri-residue producers, bulk transport partners, and biogas engineers across India under one transparent B2B procurement lifecycle.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm shadow-pop">
              <img src={images.plant} alt="Green energy plant" className="h-60 w-full rounded-xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission + Animated Counters */}
      <section className="sec-light py-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Why we built EcoSource</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900">
                Replacing fragmented calls and spreadsheets with structured execution
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Indian industrial boilers transitioning from coal to groundnut-shell briquettes, wood pellets, and agri-residues struggled with unverified calorific specs, informal quote chasing, and blind logistics dispatch. EcoSource unifies verified supplier onboarding, multi-vendor RFQs, GST invoicing, fleet POD, and biogas advisory.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { value: stats.verifiedSuppliers, suffix: '+', label: 'Verified suppliers' },
              { value: stats.products, suffix: '', label: 'Listed materials' },
              { value: stats.shipments, suffix: '', label: 'Tracked shipments' },
              { value: stats.biogas, suffix: '', label: 'Biogas projects' },
            ].map((s, idx) => (
              <Reveal key={s.label} delay={idx * 50}>
                <div className="sp-card p-5">
                  <p className="font-display text-3xl font-semibold text-forest-800"><Counter value={s.value} suffix={s.suffix} /></p>
                  <p className="mt-1 text-xs font-medium text-ink-500">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Ecosystem Role Showcase */}
      <section className="sec-tint py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Ecosystem Participants</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900">Who EcoSource Serves</h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { img: images.textile, icon: Users, label: 'Industrial Buyers', desc: 'Textile mills, packaging plants & thermal boilers replacing coal with verified biomass.' },
              { img: images.harvest, icon: Leaf, label: 'Biomass Suppliers', desc: 'Briquette, pellet, wood chip, biochar, and bio-CNG producers across India.' },
              { img: images.truck, icon: Truck, label: 'Logistics Partners', desc: 'Bulk tippers & covered fleets handling pickup through receiver-signed POD.' },
              { img: images.biogas, icon: ShieldCheck, label: 'Biogas Projects', desc: 'Dairies, canteens & CBG developers submitting and tracking digester builds.' },
            ].map((item, idx) => (
              <Reveal key={item.label} delay={idx * 50}>
                <div className="sp-card group overflow-hidden p-0 h-full">
                  <div className="relative h-36 overflow-hidden">
                    <img src={item.img} alt={item.label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="mb-2 flex items-center gap-2 text-forest-700">
                      <item.icon className="h-4 w-4" />
                      <h3 className="text-sm font-bold text-ink-900">{item.label}</h3>
                    </div>
                    <p className="text-xs leading-relaxed text-ink-600">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: 'Our Mission', desc: 'Make sustainable biomass and biofuel procurement transparent, auditable, and reliable across Indian industry.' },
              { icon: ShieldCheck, title: 'Verification First', desc: 'Every supplier undergoes GST, MSME/Udyam, BIS, ISO, and SATAT documentation review before verification.' },
              { icon: BarChart3, title: 'Specification Intelligence', desc: 'Compare calorific value, moisture %, ash content, MOQ, and sustainability scores side by side.' },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 45}>
                <div className="sp-card h-full">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDEEE3] text-[#A9560F]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#cf6710]">
              Join EcoSource <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
