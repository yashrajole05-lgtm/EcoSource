import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Building2, FileText, BarChart3, Users, PackageCheck, ShoppingBag, Truck, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { images } from '@/data/images';

const roleJourneys = {
  buyer: {
    label: 'For Buyers',
    title: 'Industrial Biomass & Biofuel Procurement',
    desc: 'From discovering BIS/SATAT-certified Indian suppliers to awarding GST purchase orders and tracking Proof of Delivery.',
    image: images.textile,
    ctaTo: '/register',
    ctaLabel: 'Register as Buyer',
    steps: [
      'Filter verified feedstocks by calorific value, moisture %, MOQ, and state',
      'Issue multi-supplier RFQs and benchmark itemized quotes side by side',
      'Negotiate unit prices & Net 30/45 payment terms with full audit history',
      'Pay INR GST invoices and follow live vehicle & POD delivery status',
    ],
  },
  supplier: {
    label: 'For Suppliers',
    title: 'Direct Access to Enterprise Boiler & Plant Demand',
    desc: 'Publish technical feedstock specs, respond to qualified RFQs, and coordinate dispatch through EcoSource logistics.',
    image: images.factory,
    ctaTo: '/register?role=supplier',
    ctaLabel: 'Register as Supplier',
    steps: [
      'List briquettes, pellets, parali, chips, or bio-CNG with real photos & specs',
      'Receive targeted RFQs from verified mills and packaging manufacturers',
      'Submit GST-calculated quotations and counter-offer on commercial terms',
      'Accept POs to auto-dispatch logistics jobs and track batch fulfillment',
    ],
  },
  logistics: {
    label: 'For Logistics Partners',
    title: 'Bulk Biomass Freight & Digital Proof of Delivery',
    desc: 'Claim open plant-to-mill loads across Indian industrial corridors with clear freight rates and POD verification.',
    image: images.truck,
    ctaTo: '/register?role=logistics',
    ctaLabel: 'Register as Logistics Partner',
    steps: [
      'View open transport jobs generated automatically when sellers accept POs',
      'Accept routes, assign vehicle number, driver name, and contact mobile',
      'Advance shipment status live from Assigned → Picked Up → In Transit',
      'Upload receiver confirmation and delivery photo to settle transport fees',
    ],
  },
} as const;

const allSteps = [
  { icon: Search, title: 'Discover Materials', desc: 'Filter verified biomass, pellets, wood chips, and biofuels by calorific value, moisture, MOQ, and dispatch state.' },
  { icon: Building2, title: 'Inspect Associated Suppliers', desc: 'Verify GST/MSME documents, BIS/ISO/SATAT certifications, plant capacities, and buyer reviews.' },
  { icon: FileText, title: 'Create Structured RFQ', desc: 'Specify material line items, target INR price, delivery location, and quality criteria across invited vendors.' },
  { icon: BarChart3, title: 'Compare Quotations', desc: 'Evaluate itemized unit prices, 18% GST totals, shipping charges, lead times, and validity side by side.' },
  { icon: Users, title: 'Negotiate Terms', desc: 'Exchange counter-offers with suppliers in a dedicated workspace with a complete commercial audit log.' },
  { icon: PackageCheck, title: 'Award & Issue PO', desc: 'Accept the winning quote to lock commercial terms, issue a Purchase Order, and generate a GST invoice.' },
  { icon: ShoppingBag, title: 'Settle INR Payments', desc: 'Record NEFT, RTGS, or UPI settlements and download GST tax invoices cleanly.' },
  { icon: Truck, title: 'Track Logistics & POD', desc: 'Monitor vehicle/driver assignment, transit milestones, and receiver-signed Proof of Delivery in real time.' },
];

export function HowItWorksPage() {
  const [roleTab, setRoleTab] = useState<keyof typeof roleJourneys>('buyer');
  const active = roleJourneys[roleTab];

  return (
    <div className="bg-white">
      {/* Split Architectural Hero */}
      <section className="bg-blueprint-iso relative overflow-hidden py-16 text-white lg:py-20">
        <img src={images.warehouse} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F2B57F]">
              End-to-End Procurement Architecture
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              How EcoSource Connects Supply, Orders & Delivery
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-forest-100/90">
              One connected thread linking buyers, verified biomass suppliers, logistics partners, and biogas engineering teams across India.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['01 Discovery', '02 RFQ', '03 Quotes', '04 Negotiation', '05 PO & GST', '06 POD'].map((pill) => (
                <span key={pill} className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-forest-50">
                  {pill}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm shadow-pop">
              <img src={images.warehouse} alt="Biomass fulfillment hub" className="h-64 w-full rounded-xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Role Switcher */}
      <section className="sec-light py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Role Playbooks</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-ink-900">Choose Your Workspace Journey</h2>
            </div>
            <div className="flex rounded-xl border border-sage-200 bg-sage-50 p-1">
              {(Object.keys(roleJourneys) as (keyof typeof roleJourneys)[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRoleTab(key)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    roleTab === key ? 'bg-forest-700 text-white shadow-soft' : 'text-ink-600 hover:text-ink-900'
                  }`}
                >
                  {roleJourneys[key].label}
                </button>
              ))}
            </div>
          </div>

          <div key={roleTab} className="grid items-center gap-8 rounded-2xl border border-sage-200 bg-[#F7FAF9] p-6 shadow-card animate-fade-in lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-6">
              <img src={active.image} alt={active.title} className="h-72 w-full rounded-xl object-cover shadow-soft" />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-[#FDEEE3] px-3 py-1 text-xs font-bold text-[#A9560F]">
                {active.label}
              </span>
              <h3 className="font-display text-2xl font-semibold text-ink-900">{active.title}</h3>
              <p className="text-sm leading-relaxed text-ink-600">{active.desc}</p>
              <ul className="space-y-2.5 pt-2">
                {active.steps.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-ink-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link to={active.ctaTo} className="inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#cf6710]">
                  {active.ctaLabel} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 8-Step Lifecycle Grid */}
      <section className="sec-tint py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Step-by-Step Reference</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-ink-900">Complete 8-Stage Procurement Flow</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {allSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 45}>
                <div className="sp-card flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                        <step.icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#FDEEE3] px-2.5 py-0.5 text-xs font-bold text-[#A9560F]">0{i + 1}</span>
                    </div>
                    <h3 className="text-base font-bold text-ink-900">{step.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-600">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-blueprint-iso p-8 text-center text-white">
            <h2 className="font-display text-2xl font-semibold">Experience the workflow with Indian sample data</h2>
            <p className="mt-2 text-sm text-forest-100/90">Sign in as a buyer, supplier, logistics partner, or admin in one click.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#cf6710]">
                Create Account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
                Try Demo Accounts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
