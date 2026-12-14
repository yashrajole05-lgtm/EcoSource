import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, BarChart3, Truck, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { homeForRole } from '@/utils/roles';
import { platformStats } from '@/data/store';
import { images } from '@/data/images';
import { EcoSourceLogo } from '@/components/brand/EcoSourceLogo';
import { Button, Input, useToast } from '@/components/ui';

export function LoginPage() {
  const { signIn } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('rahul@suryatextiles.in');
  const [password, setPassword] = useState('demo');
  const [loading, setLoading] = useState(false);
  const stats = platformStats();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await signIn(email, password);
      notify('success', `Welcome back, ${user.name.split(' ')[0]}`);
      navigate(homeForRole(user.role));
    } catch {
      notify('error', 'Invalid credentials. Try the demo accounts below.');
    } finally {
      setLoading(false);
    }
  };

  const demoAccounts = [
    { label: 'Buyer', org: 'Surya Textiles, Surat', email: 'rahul@suryatextiles.in' },
    { label: 'Supplier', org: 'Punjab Biomass, PB', email: 'gurpreet@punjabbmass.in' },
    { label: 'Logistics', org: 'Bharat Logistics, MH', email: 'vikram@bharatlogistics.in' },
    { label: 'Admin', org: 'Platform Control', email: 'admin@ecosource.in' },
  ];

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left architectural panel */}
      <div className="bg-blueprint-iso relative hidden lg:flex flex-col justify-between text-white p-12 overflow-hidden">
        <img src={images.warehouse} alt="Biomass warehouse" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative flex items-center justify-between">
          <Link to="/">
            <EcoSourceLogo variant="horizontal" theme="dark" showTagline size="md" />
          </Link>
          <Link to="/" className="text-xs font-medium text-forest-200 hover:text-white">← Back to site</Link>
        </div>

        <div className="relative space-y-6">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#E77817]/40 bg-[#E77817]/15 px-3 py-1 text-xs font-semibold text-[#F2B57F] mb-4">
              Indian Biomass & Biogas Exchange
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight">
              Enterprise sourcing from RFQ to Proof of Delivery.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest-100/90 max-w-md">
              Connect with verified Indian biomass producers, compare GST quotations, and track fleet deliveries in real time.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm max-w-md">
            <img src={images.warehouse} alt="Supply chain hub" className="h-36 w-full rounded-xl object-cover" />
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-lg bg-black/25 p-2">
                <p className="font-display text-lg font-bold text-[#F2B57F]">{stats.verifiedSuppliers}+</p>
                <p className="text-[11px] text-forest-100">Suppliers</p>
              </div>
              <div className="rounded-lg bg-black/25 p-2">
                <p className="font-display text-lg font-bold text-white">{stats.products}</p>
                <p className="text-[11px] text-forest-100">Materials</p>
              </div>
              <div className="rounded-lg bg-black/25 p-2">
                <p className="font-display text-lg font-bold text-white">{stats.shipments}</p>
                <p className="text-[11px] text-forest-100">Shipments</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {[
              { icon: ShieldCheck, label: 'Verified supplier & GST document registry' },
              { icon: BarChart3, label: 'Structured RFQ, quote & negotiation threads' },
              { icon: Truck, label: 'Shared buyer-seller-logistics POD timeline' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#F2B57F]">
                  <item.icon className="h-4 w-4" />
                </span>
                <span className="text-sm text-forest-50">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-forest-200">© 2026 EcoSource · Mumbai · New Delhi · Bengaluru</p>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-[#F1F6F4]">
        <div className="w-full max-w-md rounded-2xl border border-sage-200 bg-white p-6 sm:p-8 shadow-card animate-fade-in">
          <div className="lg:hidden mb-6 flex items-center justify-between">
            <Link to="/">
              <EcoSourceLogo variant="horizontal" theme="light" size="sm" />
            </Link>
            <Link to="/" className="text-xs font-medium text-ink-500">Home</Link>
          </div>

          <p className="text-xs font-bold uppercase tracking-wider text-forest-700">Workspace Access</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink-900">Sign in to EcoSource</h1>
          <p className="mt-1 text-sm text-ink-500">Enter your credentials or select a demo account below.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.in" required />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-ink-600">
                <input type="checkbox" className="rounded border-sage-300 text-forest-600 focus:ring-forest-500" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-sm font-medium text-forest-700 hover:text-forest-800">Forgot password?</Link>
            </div>
            <Button type="submit" loading={loading} className="w-full bg-[#E77817] hover:bg-[#cf6710]" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Sign In
            </Button>
          </form>

          <div className="mt-6 rounded-xl border border-sage-200 bg-sage-50/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-2.5">
              Quick Demo Accounts (password: <span className="font-mono text-ink-800">demo</span>)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((a) => (
                <button
                  key={a.email}
                  type="button"
                  onClick={() => { setEmail(a.email); setPassword('demo'); }}
                  className={`rounded-lg border px-3 py-2 text-left transition ${
                    email === a.email
                      ? 'border-forest-600 bg-forest-50 text-forest-900'
                      : 'border-sage-200 bg-white text-ink-700 hover:border-forest-300'
                  }`}
                >
                  <p className="text-xs font-bold">{a.label}</p>
                  <p className="truncate text-[11px] text-ink-500">{a.org}</p>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-ink-500">
            New to EcoSource? <Link to="/register" className="font-semibold text-forest-700 hover:text-[#E77817]">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
