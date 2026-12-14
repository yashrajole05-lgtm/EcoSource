import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Package, Truck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { completeRegistration, resendOtp, startRegistration, verifyOtp } from '@/data/store';
import { images } from '@/data/images';
import { EcoSourceLogo } from '@/components/brand/EcoSourceLogo';
import { Button, Input, Select, useToast } from '@/components/ui';
import type { UserRole } from '@/types';

const DEV = import.meta.env.DEV;

const businessTypes = [
  { value: 'Private Limited', label: 'Private Limited' },
  { value: 'LLP', label: 'LLP' },
  { value: 'Partnership', label: 'Partnership' },
  { value: 'Proprietorship', label: 'Proprietorship' },
  { value: 'Co-operative', label: 'Co-operative' },
  { value: 'Public Limited', label: 'Public Limited' },
];

export function RegisterPage() {
  const { adoptSession } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preset = params.get('role');
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [sessionId, setSessionId] = useState('');
  const [devCodes, setDevCodes] = useState({ email: '', mobile: '' });
  const [emailCode, setEmailCode] = useState('');
  const [mobileCode, setMobileCode] = useState('');
  const [emailOk, setEmailOk] = useState(false);
  const [mobileOk, setMobileOk] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '+91',
    password: '',
    confirm: '',
    organizationName: '',
    businessType: 'Private Limited',
    address: '',
    buyer: preset !== 'supplier' && preset !== 'logistics',
    supplier: preset === 'supplier',
    logistics: preset === 'logistics',
  });

  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  const roles = (): UserRole[] => {
    const next: UserRole[] = [];
    if (form.buyer) next.push('buyer');
    if (form.supplier) next.push('supplier');
    if (form.logistics) next.push('logistics');
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selected = roles();
    if (!selected.length) {
      notify('error', 'Select at least one account role.');
      return;
    }
    if (form.logistics && (form.buyer || form.supplier)) {
      notify('error', 'A logistics partner account is separate from buyer and seller roles.');
      return;
    }
    if (form.password !== form.confirm) {
      notify('error', 'Passwords do not match.');
      return;
    }
    if (form.password.length < 8) {
      notify('error', 'Password must be at least 8 characters.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      notify('error', 'Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setLoading(true);
    try {
      const session = startRegistration({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone,
        countryCode: form.countryCode,
        organizationName: form.organizationName.trim(),
        businessType: form.businessType,
        address: form.address.trim(),
        roles: selected,
      });
      setSessionId(session.id);
      setDevCodes({ email: session.emailOtp, mobile: session.mobileOtp });
      setStep('otp');
      notify('success', 'Verification codes generated. Confirm email and mobile to finish.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const verify = (channel: 'email' | 'mobile') => {
    setLoading(true);
    try {
      const session = verifyOtp(sessionId, channel, channel === 'email' ? emailCode : mobileCode, false);
      setEmailOk(session.emailVerified);
      setMobileOk(session.mobileVerified);
      notify('success', channel === 'email' ? 'Email verified.' : 'Mobile verified.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const bypass = (channel: 'email' | 'mobile') => {
    if (!DEV) return;
    try {
      const session = verifyOtp(sessionId, channel, '', true);
      setEmailOk(session.emailVerified);
      setMobileOk(session.mobileVerified);
      notify('info', 'Development bypass applied.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Bypass failed.');
    }
  };

  const resend = (channel: 'email' | 'mobile') => {
    try {
      const session = resendOtp(sessionId, channel);
      setDevCodes({ email: session.emailOtp, mobile: session.mobileOtp });
      notify('success', 'A new code was issued.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not resend.');
    }
  };

  const finish = () => {
    setLoading(true);
    try {
      const { user, token } = completeRegistration(sessionId);
      adoptSession(user, token);
      notify('success', `Welcome to EcoSource, ${user.name.split(' ')[0]}`);
      navigate('/app/onboarding');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not complete registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="bg-blueprint-iso relative hidden lg:flex flex-col justify-between text-white p-12 overflow-hidden">
        <img src={images.factory} alt="Biomass facility" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative flex items-center justify-between">
          <Link to="/">
            <EcoSourceLogo variant="horizontal" theme="dark" showTagline size="md" />
          </Link>
          <Link to="/" className="text-xs font-medium text-forest-200 hover:text-white">← Back to site</Link>
        </div>

        <div className="relative space-y-6">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#E77817]/40 bg-[#E77817]/15 px-3 py-1 text-xs font-semibold text-[#F2B57F] mb-4">
              Buyer · Seller · Dual · Logistics
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight">Join India’s biomass and biogas procurement network.</h2>
            <p className="mt-3 text-sm text-forest-100/90 max-w-md">One verified organization onboarding flow with dual buyer+seller support and separate logistics fleet registration.</p>
          </div>

          <div className="grid gap-3 max-w-md">
            {[
              { icon: ShoppingBag, title: 'Buyers & Dual Accounts', desc: 'Post RFQs, compare quotes, pay GST invoices & request biogas.' },
              { icon: Package, title: 'Biomass & Biofuel Sellers', desc: 'List materials with real specs & images and bid on RFQs.' },
              { icon: Truck, title: 'Logistics Partners', desc: 'Accept plant-to-mill loads and upload Proof of Delivery.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F2B57F]">
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-forest-100/80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-forest-200">Admin accounts are provisioned internally by EcoSource. They cannot be created publicly.</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10 bg-[#F1F6F4]">
        <div className="w-full max-w-lg rounded-2xl border border-sage-200 bg-white p-6 sm:p-8 shadow-card animate-fade-in">
          <div className="lg:hidden mb-5 flex items-center justify-between">
            <Link to="/"><EcoSourceLogo variant="horizontal" theme="light" size="sm" /></Link>
            <Link to="/" className="text-xs font-medium text-ink-500">Home</Link>
          </div>
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold">
            <span className={`rounded-full px-2.5 py-0.5 ${step === 'form' ? 'bg-forest-700 text-white' : 'bg-forest-50 text-forest-700'}`}>
              01 Details
            </span>
            <span className="text-ink-300">→</span>
            <span className={`rounded-full px-2.5 py-0.5 ${step === 'otp' ? 'bg-forest-700 text-white' : 'bg-sage-100 text-ink-500'}`}>
              02 Email & Mobile OTP
            </span>
            <span className="text-ink-300">→</span>
            <span className="rounded-full bg-sage-100 px-2.5 py-0.5 text-ink-500">
              03 Onboarding
            </span>
          </div>

          <h1 className="font-display text-2xl font-semibold text-ink-900">{step === 'form' ? 'Create your account' : 'Verify email and mobile'}</h1>
          <p className="mt-1 text-sm text-ink-500">{step === 'form' ? 'Business details stay with your organisation profile.' : 'Both codes must be confirmed before the account is created.'}</p>

          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input label="Full name" value={form.name} onChange={(e) => set({ name: e.target.value })} required className="sm:col-span-2" />
              <Input label="Work email" type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} required />
              <div className="grid grid-cols-[88px_1fr] gap-2">
                <Input label="Code" value={form.countryCode} onChange={(e) => set({ countryCode: e.target.value })} required />
                <Input label="Mobile" value={form.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="9876543210" required />
              </div>
              <Input label="Password" type="password" value={form.password} onChange={(e) => set({ password: e.target.value })} required />
              <Input label="Confirm password" type="password" value={form.confirm} onChange={(e) => set({ confirm: e.target.value })} required />
              <Input label="Business name" value={form.organizationName} onChange={(e) => set({ organizationName: e.target.value })} required className="sm:col-span-2" />
              <Select label="Business type" value={form.businessType} onChange={(e) => set({ businessType: e.target.value })} options={businessTypes} />
              <Input label="Business address" value={form.address} onChange={(e) => set({ address: e.target.value })} placeholder="City, State" required />
              <fieldset className="sm:col-span-2 rounded-xl border border-sage-200 bg-sage-50/50 p-3.5">
                <legend className="px-1.5 text-xs font-bold uppercase tracking-wider text-ink-600">Account roles</legend>
                <div className="mt-1.5 flex flex-wrap gap-4 text-sm">
                  <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={form.buyer} onChange={(e) => set({ buyer: e.target.checked })} /> Buyer</label>
                  <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={form.supplier} onChange={(e) => set({ supplier: e.target.checked })} /> Seller</label>
                  <label className="flex items-center gap-2 font-medium"><input type="checkbox" checked={form.logistics} onChange={(e) => set({ logistics: e.target.checked })} /> Logistics partner</label>
                </div>
                <p className="mt-2 text-xs text-ink-500">One account can be both buyer and seller. Logistics is a separate registration.</p>
              </fieldset>
              <Button type="submit" loading={loading} className="sm:col-span-2 bg-[#E77817] hover:bg-[#cf6710]">Continue to verification</Button>
            </form>
          ) : (
            <div className="mt-6 space-y-4">
              {DEV && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-900">
                  <p className="font-semibold">Development only</p>
                  <p className="mt-1">Email OTP: <span className="font-mono font-semibold">{devCodes.email}</span></p>
                  <p>Mobile OTP: <span className="font-mono font-semibold">{devCodes.mobile}</span></p>
                  <p className="mt-1 text-xs">These codes are hidden when the app is built for production.</p>
                </div>
              )}
              <div className="flex gap-2">
                <Input label="Email OTP" value={emailCode} onChange={(e) => setEmailCode(e.target.value)} disabled={emailOk} />
                <div className="flex items-end gap-2 pb-0.5">
                  <Button type="button" disabled={emailOk} onClick={() => verify('email')}>{emailOk ? <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Verified</span> : 'Verify'}</Button>
                  {DEV && <Button type="button" variant="outline" disabled={emailOk} onClick={() => bypass('email')}>Bypass</Button>}
                  <Button type="button" variant="ghost" onClick={() => resend('email')}>Resend</Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Input label="Mobile OTP" value={mobileCode} onChange={(e) => setMobileCode(e.target.value)} disabled={mobileOk} />
                <div className="flex items-end gap-2">
                  <Button type="button" disabled={mobileOk} onClick={() => verify('mobile')}>{mobileOk ? <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Verified</span> : 'Verify'}</Button>
                  {DEV && <Button type="button" variant="outline" disabled={mobileOk} onClick={() => bypass('mobile')}>Bypass</Button>}
                  <Button type="button" variant="ghost" onClick={() => resend('mobile')}>Resend</Button>
                </div>
              </div>
              <Button className="w-full bg-[#E77817] hover:bg-[#cf6710]" disabled={!emailOk || !mobileOk} loading={loading} onClick={finish}>Create account</Button>
            </div>
          )}

          <p className="mt-6 text-center text-sm text-ink-500">
            Already registered? <Link to="/login" className="font-semibold text-forest-700 hover:text-[#E77817]">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
