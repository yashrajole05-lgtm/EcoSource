import { Link } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck, Leaf, FileText, Truck, Search, Users, BarChart3,
  Flame, CheckCircle2, Layers, Receipt, Sparkles, GitCompare,
  Building2, Clock, TrendingUp, ClipboardCheck,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { PlatformLifecycleDial } from '@/components/public/PlatformLifecycleDial';
import { EcoSourceLogo } from '@/components/brand/EcoSourceLogo';
import { listMaterials, listSuppliers, listCategories, platformStats } from '@/data/store';
import { images } from '@/data/images';
import { VerificationBadge } from '@/components/ui';

const lifecycleStages = [
  {
    num: '01',
    name: 'Discovery',
    icon: Search,
    items: ['Calorific & moisture spec filtering', 'Side-by-side material comparison'],
    tags: ['Catalog', 'Compare'],
  },
  {
    num: '02',
    name: 'RFQ Intake',
    icon: FileText,
    items: ['Multi-material & MOQ line items', 'Targeted verified supplier invites'],
    tags: ['RFQ Wizard', 'Multi-vendor'],
  },
  {
    num: '03',
    name: 'Quotation',
    icon: BarChart3,
    items: ['Line-item pricing & lead times', 'Automated 18% GST & freight math'],
    tags: ['Quote Matrix', 'GST 18%'],
  },
  {
    num: '04',
    name: 'Negotiation',
    icon: Users,
    items: ['Structured price & term counter-offers', 'Audited buyer-seller thread'],
    tags: ['Counter-offers', 'Audit Trail'],
  },
  {
    num: '05',
    name: 'Order & Pay',
    icon: Receipt,
    items: ['One-click PO award from quote', 'NEFT / RTGS / UPI & GST receipts'],
    tags: ['PO Issue', 'INR Invoices'],
  },
  {
    num: '06',
    name: 'Delivery & Biogas',
    icon: Truck,
    items: ['5-step shared logistics timeline', 'Photo POD & biogas project tracker'],
    tags: ['Fleet POD', 'Biogas'],
  },
];

const solutionModules = [
  {
    icon: Layers,
    title: 'Material Marketplace & Compare',
    desc: 'Discover BIS/FSC/SATAT-aligned briquettes, pellets, bagasse, parali, wood chips and bio-CNG with full calorific, ash and moisture specs.',
    to: '/materials',
    cta: 'Browse marketplace',
  },
  {
    icon: FileText,
    title: 'Structured RFQ & Quotation Engine',
    desc: 'Replace scattered WhatsApp quotes with itemized RFQs, multi-supplier invitations, validity dates, and side-by-side price comparison.',
    to: '/login',
    cta: 'Explore RFQ workflow',
  },
  {
    icon: Users,
    title: 'Live Commercial Negotiation',
    desc: 'Send counter-offers on unit price, lead time, and Net 30/45 payment terms while keeping an immutable decision log.',
    to: '/how-it-works',
    cta: 'See how it works',
  },
  {
    icon: Receipt,
    title: 'Purchase Orders & GST Invoicing',
    desc: 'Convert accepted quotes into POs automatically, track batch fulfillment, record INR payments, and download GST tax invoices.',
    to: '/login',
    cta: 'View PO ledger',
  },
  {
    icon: Truck,
    title: 'Fleet Logistics & Proof of Delivery',
    desc: 'Logistics partners accept dispatch jobs, assign vehicle & driver details, and upload receiver-confirmed POD shared with buyer and seller.',
    to: '/register?role=logistics',
    cta: 'Join as logistics partner',
  },
  {
    icon: Flame,
    title: 'Biogas Advisory & Project Tracking',
    desc: 'Review feedstock guides for farm, kitchen, and industrial CBG plants, submit site requests, and track engineering progress.',
    to: '/biogas',
    cta: 'Explore biogas services',
  },
];

const capabilities = [
  {
    icon: ShieldCheck,
    title: 'Verified Indian Supplier Registry',
    desc: 'Admin verification reviews GST, Udyam/MSME, BIS, ISO, and SATAT credentials before marking supplier profiles verified.',
  },
  {
    icon: Building2,
    title: 'Dual Buyer + Seller Workspaces',
    desc: 'Aggregators and energy firms can register once for both buying and selling, switching portals cleanly from the sidebar.',
  },
  {
    icon: GitCompare,
    title: 'Specification Benchmarking',
    desc: 'Compare up to four renewable feedstocks side by side across price/MT, MOQ, stock, moisture, ash content, and calorific value.',
  },
  {
    icon: ClipboardCheck,
    title: 'Shared Fulfillment & POD Timeline',
    desc: 'Every PO acceptance auto-creates a tracked shipment whose requested-to-delivered milestones sync across buyer, seller, and carrier.',
  },
  {
    icon: Sparkles,
    title: 'EcoBot Store & Lead Assistant',
    desc: 'Answers catalog, supplier, and order questions from live store data and captures buyer, supplier, or logistics leads.',
  },
];

const outcomes = [
  {
    icon: Clock,
    title: 'Faster Supplier Discovery',
    desc: 'Cut weeks of phone outreach by filtering verified Indian biomass and biofuel suppliers by state, grade, and stock.',
  },
  {
    icon: TrendingUp,
    title: 'Transparent Price Discovery',
    desc: 'Benchmark multiple supplier quotations side by side with landed GST and freight estimates before awarding a PO.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Quality & Moisture Specs',
    desc: 'Inspect calorific value, ash %, density, and buyer reviews upfront so boiler feedstocks match plant specifications.',
  },
  {
    icon: Truck,
    title: 'Zero Dispatch Blind Spots',
    desc: 'Track vehicle numbers, driver contacts, transit notes, and receiver-signed Proof of Delivery in one shared timeline.',
  },
  {
    icon: Receipt,
    title: 'Audit-Ready INR & GST Records',
    desc: 'Every RFQ, counter-offer, PO amendment, payment settlement, and verification decision is logged with timestamps.',
  },
  {
    icon: Flame,
    title: 'Structured Biogas Rollouts',
    desc: 'Move from feedstock feasibility guides to approved CBG or commercial digester installations with tracked milestones.',
  },
];

const faqs = [
  {
    q: 'What is the EcoSource Platform and who is it built for?',
    a: 'EcoSource is a B2B green-energy procurement and logistics exchange built for Indian industrial buyers (textile mills, packaging plants, boilers), verified biomass and biofuel suppliers, and bulk transport partners — plus buyers planning biogas installations.',
  },
  {
    q: 'Which materials and categories are supported on EcoSource?',
    a: 'EcoSource supports Biomass Briquettes, Biomass Pellets, Agricultural Residue (paddy straw/parali, sugarcane bagasse, cotton stalks), Wood Chips, Biomass Raw Materials (rice husk, coconut husk), Organic Waste (biochar, vermicompost), and Biogas-Related Materials (bio-CNG, B100 biodiesel).',
  },
  {
    q: 'How does EcoSource connect RFQs, Purchase Orders, and Logistics?',
    a: 'Buyers create structured RFQs and invite suppliers. Once a quotation is negotiated and accepted, EcoSource issues a Purchase Order and generates a GST invoice. When the seller accepts the PO, a shipment job is automatically created for logistics partners, sharing one live timeline with buyer and seller through Proof of Delivery.',
  },
  {
    q: 'Can one organization act as both a buyer and a seller?',
    a: 'Yes. During registration you can select both Buyer and Seller roles (for example, biomass aggregators or energy solutions companies) and switch seamlessly between workspaces. Logistics partner accounts are registered separately, and admin accounts are provisioned internally.',
  },
  {
    q: 'How do logistics partners update deliveries and Proof of Delivery?',
    a: 'Verified logistics partners open the Job Board, accept or decline dispatch requests, assign vehicle number and driver details, advance status through Picked Up and In Transit, and submit Proof of Delivery with receiver confirmation and photo/document upload.',
  },
  {
    q: 'How do biogas installation guides and requests work?',
    a: 'Public visitors can read educational guides covering plant types, capacity sizing, installation steps, and maintenance on the Biogas page. Logged-in buyers can submit site and capacity requests and track admin review, engineer assignment, and percentage progress updates.',
  },
];

export function LandingPage() {
  const stats = platformStats();
  const featured = listMaterials({ sort: 'newest' }).filter((m) => m.featured).slice(0, 3);
  const suppliers = listSuppliers().filter((s) => s.verification === 'verified').slice(0, 4);
  const categories = listCategories();

  return (
    <div className="bg-white text-ink-900">
      {/* ===== 1. DARK BLUEPRINT HERO ===== */}
      <section className="bg-blueprint-iso relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-medium text-forest-200">
              <Link to="/materials" className="hover:text-white">Platform</Link>
              <span>/</span>
              <span className="text-white">Green Energy Exchange</span>
            </div>

            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                <Leaf className="h-3.5 w-3.5 text-[#F2B57F]" />
                B2B Exchange
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E77817]/40 bg-[#E77817]/15 px-3 py-1 text-xs font-medium text-[#F2B57F]">
                India · INR & GST Ready
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              EcoSource Green Energy Platform
            </h1>
            <p className="mt-3 text-lg font-medium text-[#F2B57F]">
              End-to-End Biomass, Biofuel & Biogas Procurement Lifecycle
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-forest-100/90">
              EcoSource is India’s single source of truth for industrial biomass buyers, verified agri-residue suppliers, and bulk logistics partners. Connect material discovery, RFQs, negotiation, GST purchase orders, and live Proof of Delivery in one unified workspace.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-forest-200">Sectors:</span>
              {['Biomass Briquettes', 'Agri-Residue', 'Bio-CNG & Biofuels', 'Biogas Plants'].map((tag) => (
                <Link
                  key={tag}
                  to="/materials"
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-forest-50 hover:bg-white/15"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/materials"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-[#cf6710]"
              >
                Explore Marketplace <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Create Account
              </Link>
              <Link
                to="/login"
                className="px-3 py-3 text-sm font-medium text-[#F2B57F] underline-offset-4 hover:underline"
              >
                Try Demo Login
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PlatformLifecycleDial />
          </div>
        </div>
      </section>

      {/* ===== 2. OVERVIEW (WHITE) ===== */}
      <section className="sec-light py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Overview</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
                Closing the Information Gap in Green Fuel Sourcing
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Industrial biomass and agri-residue supply chains often suffer from fragmented execution — supplier quotes sit in emails and spreadsheets, moisture and calorific specs go unverified, and plant teams have no visibility once a truck leaves the depot.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                EcoSource standardizes the full procurement thread across Indian states — from Gujarat textile boilers and Kanpur packaging units to Punjab briquette plants and Pune bulk hauliers — giving every stakeholder an auditable digital record.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/how-it-works" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-800">
                  See full procurement lifecycle <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={80}>
              <div className="rounded-2xl border border-sage-200 bg-[#F7FAF9] p-6 shadow-card sm:p-8">
                <div className="flex items-center justify-between border-b border-sage-200 pb-4">
                  <EcoSourceLogo variant="horizontal" theme="light" showTagline size="sm" />
                  <span className="rounded-full bg-forest-50 px-2.5 py-1 text-xs font-semibold text-forest-700">Live Demo Store</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-600">
                  Connects procurement teams, verified suppliers, logistics carriers, and biogas project engineers in one structured workflow.
                </p>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-500">
                  It standardizes how you move from
                </p>
                <ol className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {[
                    ['01', 'Discover'],
                    ['02', 'Post RFQ'],
                    ['03', 'Compare Quotes'],
                    ['04', 'Negotiate'],
                    ['05', 'PO & GST Pay'],
                    ['06', 'Deliver & POD'],
                  ].map(([num, label]) => (
                    <li
                      key={num}
                      className="flex items-center gap-2 rounded-xl border border-sage-200 bg-white px-3 py-2.5 text-xs font-semibold text-ink-800 shadow-soft"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDEEE3] text-[11px] font-bold text-[#A9560F]">
                        {num}
                      </span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== 3. STICKY SPLIT + 6 SOLUTION MODULES (TINT) ===== */}
      <section className="sec-tint py-16 lg:py-24" id="modules">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-forest-700 px-3 py-1.5 text-xs font-semibold text-white">
                <Leaf className="h-4 w-4" /> EcoSource Suite
              </div>
              <h2 className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
                Built for the Entire Procurement Lifecycle
              </h2>
              <p className="mt-2 text-base font-medium text-forest-800">
                Enterprise Intelligence Across Biomass, Biofuel & Biogas Operations
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Engineered for industrial procurement teams, feedstock aggregators, and logistics carriers. EcoSource unifies catalog discovery, RFQ benchmarking, commercial negotiation, GST invoicing, and dispatch POD under one digital thread.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-sage-200 bg-white p-4 shadow-soft">
                <div>
                  <p className="font-display text-2xl font-semibold text-forest-800"><Counter value={stats.verifiedSuppliers} /></p>
                  <p className="text-xs text-ink-500">Verified suppliers</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-forest-800"><Counter value={stats.products} /></p>
                  <p className="text-xs text-ink-500">Active listings</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-forest-800"><Counter value={stats.shipments} /></p>
                  <p className="text-xs text-ink-500">Tracked jobs</p>
                </div>
              </div>

              <div className="mt-6">
                <Link to="/materials" className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-800">
                  Explore all {categories.length} material categories <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-ink-500">
              Integrated Solutions for Green Supply Chain Delivery
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {solutionModules.map((mod, idx) => (
                <Reveal key={mod.title} delay={idx * 45}>
                  <div className="sp-card flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                        <mod.icon className="h-5 w-5" />
                      </div>
                      <h4 className="text-base font-bold text-ink-900">{mod.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{mod.desc}</p>
                    </div>
                    <Link to={mod.to} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-[#E77817]">
                      {mod.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. 6-STAGE LIFECYCLE PIPELINE (WHITE) ===== */}
      <section className="sec-light py-16 lg:py-24" id="lifecycle-pipeline">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Digital Procurement Landscape</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
                End-to-End Biomass Procurement Lifecycle
              </h2>
            </div>
          </Reveal>

          <div className="relative mt-12">
            <div className="absolute left-8 right-8 top-7 hidden h-0.5 bg-sage-200 lg:block" />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {lifecycleStages.map((stage, i) => (
                <Reveal key={stage.num} delay={i * 50}>
                  <li className="relative flex h-full flex-col rounded-2xl border border-sage-200 bg-white p-4 shadow-soft">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-forest-200 bg-forest-50 text-forest-700">
                        <stage.icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[#FDEEE3] px-2.5 py-0.5 text-xs font-bold text-[#A9560F]">
                        {stage.num}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-ink-900">{stage.name}</h3>
                    <ul className="mt-2.5 flex-1 space-y-1.5 text-xs leading-relaxed text-ink-600">
                      {stage.items.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-sage-100 pt-3">
                      {stage.tags.map((t) => (
                        <span key={t} className="rounded-md bg-sage-50 px-2 py-0.5 text-[11px] font-medium text-ink-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ===== 5. DARK AURORA SPOTLIGHT MODULE (LOGISTICS & POD) ===== */}
      <section className="bg-aurora-dark relative overflow-hidden py-16 text-white lg:py-24" id="logistics-spotlight">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B57F]">
              Platform Module · Execution & Logistics
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
              Shared Logistics & Proof of Delivery
            </h2>
            <p className="mt-4 text-base leading-relaxed text-forest-100/90">
              Eliminate dispatch blind spots between factory gate and boiler yard. As soon as a supplier accepts a PO, EcoSource creates a transport job with a unified status timeline visible to buyer, seller, and logistics partner.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'Available transport job board',
                'One-click accept or decline',
                'Vehicle & driver assignment',
                '5-step live status timeline',
                'Photo & receiver POD upload',
                'INR transport fee settlement',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-forest-50">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-[#F2B57F]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/register?role=logistics"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#cf6710]"
              >
                Register as Logistics Partner <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Demo: vikram@bharatlogistics.in
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-3 backdrop-blur-sm">
              <img
                src={images.truck}
                alt="Bulk biomass transport fleet across India"
                className="h-64 w-full rounded-xl object-cover"
              />
              <div className="mt-3 grid grid-cols-5 gap-1.5 text-center text-[11px] font-semibold">
                {['Requested', 'Assigned', 'Picked Up', 'In Transit', 'Delivered'].map((s, idx) => (
                  <div
                    key={s}
                    className={`rounded-lg px-2 py-1.5 ${
                      idx <= 3 ? 'bg-forest-600/80 text-white' : 'bg-[#E77817]/90 text-white'
                    }`}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-[#F2B57F]">{stats.verifiedSuppliers}+</p>
                <p className="mt-1 text-xs text-forest-100">Verified suppliers</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">{stats.orders}</p>
                <p className="mt-1 text-xs text-forest-100">Active & fulfilled POs</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">100%</p>
                <p className="mt-1 text-xs text-forest-100">POD & GST trail</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 6. PLATFORM CAPABILITIES + FEATURED MATERIALS (TINT) ===== */}
      <section className="sec-tint py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Platform Capabilities</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
                Purpose-Built Architecture for Industrial Energy Teams
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {capabilities.map((c, idx) => (
              <Reveal key={c.title} delay={idx * 45}>
                <div className="sp-card h-full p-5">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
                    <c.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-ink-900">{c.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-600">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Live Marketplace</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink-900">Featured Renewable Feedstocks</h3>
              </div>
              <div className="flex items-center gap-3">
                <Link to="/compare" className="text-sm font-medium text-ink-600 hover:text-forest-700">Compare specs</Link>
                <Link to="/materials" className="inline-flex items-center gap-1 text-sm font-semibold text-forest-700 hover:text-forest-800">
                  View all {stats.products} materials <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((m) => (
                <ProductCard key={m.id} material={m} detailTo={`/materials/${m.id}`} quoteTo="/login" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. CORE WORKFLOW LOOP (WHITE) ===== */}
      <section className="sec-light py-16 lg:py-24" id="core-workflow">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Block 1: Copy + Media + 3 Cards */}
          <div>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Core Workflow</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
                  The Core Procurement Loop
                </h2>
                <p className="mt-3 text-base text-ink-600">
                  Where technical feedstock accuracy meets commercial speed. EcoSource turns static material sheets into structured RFQs, comparable quotes, and binding purchase orders.
                </p>
              </div>
              <div className="lg:col-span-6">
                <img
                  src={images.warehouse}
                  alt="Biomass warehouse and bagging operations"
                  className="h-64 w-full rounded-2xl border border-sage-200 object-cover shadow-card"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Standardize Feedstock Specs',
                  desc: 'Sellers publish verified pricing, MOQ, stock, calorific value, moisture %, and ash content directly into the catalog.',
                },
                {
                  step: '02',
                  title: 'Run Multi-Supplier RFQs',
                  desc: 'Buyers invite verified vendors, collect itemized quotations with lead times, and negotiate unit prices in one thread.',
                },
                {
                  step: '03',
                  title: 'Automate PO & GST Billing',
                  desc: 'Awarding a quote generates the PO, calculates 18% GST, creates the INR payment record, and issues downloadable invoices.',
                },
              ].map((card) => (
                <div key={card.step} className="sp-card">
                  <span className="inline-block rounded-full bg-[#FDEEE3] px-2.5 py-0.5 text-xs font-bold text-[#A9560F]">
                    {card.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-ink-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Block 2: Flipped Visual + 3 Execution Cards */}
          <div className="grid items-center gap-10 border-t border-sage-200 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src={images.biogas}
                alt="Biogas & renewable energy infrastructure"
                className="h-80 w-full rounded-2xl border border-sage-200 object-cover shadow-card"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Field Execution & Biogas</p>
              <h3 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
                Connected Fulfillment & Biogas Project Delivery
              </h3>
              <div className="grid gap-4 sm:grid-cols-3 pt-2">
                {[
                  {
                    title: 'Dispatch & Fleet Control',
                    desc: 'Logistics partners claim open jobs, attach vehicle & driver details, and update live transit milestones.',
                  },
                  {
                    title: 'POD Reconciliation',
                    desc: 'Receiver confirmation and delivery photos close out the shipment and update PO fulfillment to 100%.',
                  },
                  {
                    title: 'Biogas Approvals',
                    desc: 'Buyers submit CBG/farm digester specs while admins approve sites, assign engineers, and update progress.',
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-sage-200 bg-[#F7FAF9] p-4">
                    <h4 className="text-sm font-bold text-ink-900">{item.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 8. BUSINESS OUTCOMES & VERIFIED SUPPLIERS (TINT) ===== */}
      <section className="sec-tint py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Business Outcomes</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
                Protect Plant Margins and Accelerate Decarbonization
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((o, idx) => (
              <Reveal key={o.title} delay={idx * 45}>
                <div className="sp-card h-full">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDEEE3] text-[#A9560F]">
                    <o.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-ink-900">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{o.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">Verified Network</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink-900">Featured Indian Suppliers</h3>
              </div>
              <Link to="/suppliers" className="inline-flex items-center gap-1 text-sm font-semibold text-forest-700 hover:text-forest-800">
                All suppliers <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {suppliers.map((s) => (
                <Link key={s.id} to={`/suppliers/${s.id}`} className="sp-card flex overflow-hidden p-0">
                  <img src={s.image} alt={s.name} className="hidden h-auto w-40 object-cover sm:block" />
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-bold text-ink-900">{s.name}</h4>
                      <VerificationBadge status={s.verification} />
                    </div>
                    <p className="mt-1 text-xs text-ink-500">{s.location} · {s.industry}</p>
                    <p className="mt-2 line-clamp-2 text-sm text-ink-600">{s.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 9. INTERACTIVE FAQS ACCORDION (WHITE) ===== */}
      <section className="sec-light py-16 lg:py-24" id="faqs">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-forest-700">FAQs</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900">
              EcoSource Platform FAQs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Something else on your mind?{' '}
              <Link to="/contact" className="font-semibold text-forest-700 underline underline-offset-4">
                Ask our team
              </Link>{' '}
              or open EcoBot in the bottom-right corner.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-sage-200 rounded-2xl border border-sage-200 bg-white shadow-soft">
              {faqs.map((f, idx) => (
                <details key={f.q} open={idx === 0} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink-900 sm:text-base">
                    <span>{f.q}</span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-ink-600 transition group-open:rotate-45 group-open:bg-forest-50 group-open:text-forest-700">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 10. INDUSTRIAL HUBS STRIP + FINAL DARK CTA ===== */}
      <section className="sec-tint py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-500">
              Active Indian Biomass & Logistics Corridors
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {['Ludhiana, PB', 'Surat, GJ', 'Nashik, MH', 'Hubballi, KA', 'Trichy, TN', 'Indore, MP', 'Kanpur, UP'].map((hub) => (
                <span key={hub} className="rounded-lg border border-sage-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink-700 shadow-soft">
                  {hub}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blueprint-iso py-16 text-white">
        <div className="mx-auto max-w-[1280px] px-4 text-center sm:px-6 lg:px-8">
          <EcoSourceLogo variant="vertical" theme="dark" showTagline size="md" className="mb-5" />
          <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
            Start Sourcing, Supplying, or Hauling on EcoSource
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-forest-100/90 sm:text-base">
            Create a buyer, seller, dual buyer+seller, or logistics partner account with instant OTP verification, or sign in with the Indian demo accounts to evaluate the full workflow.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#E77817] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#cf6710]"
            >
              Create Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Open Demo Workspace
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-forest-100 transition hover:bg-white/10"
            >
              Contact Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
