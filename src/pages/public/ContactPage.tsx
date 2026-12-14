import { useState } from 'react';
import { Mail, Phone, Building2, CheckCircle2 } from 'lucide-react';
import { createLead, getContent } from '@/data/store';
import { Button, Input, Select, Textarea, useToast } from '@/components/ui';
import { Reveal } from '@/components/ui/Reveal';
import { images } from '@/data/images';
import type { LeadType } from '@/types';

export function ContactPage() {
  const { notify } = useToast();
  const content = getContent();
  const [submitting, setSubmitting] = useState(false);
  const [leadType, setLeadType] = useState<LeadType>('buyer');
  const [lastLeadId, setLastLeadId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSubmitting(true);
    try {
      const lead = createLead({
        type: leadType,
        name: `${String(fd.get('firstName') ?? '').trim()} ${String(fd.get('lastName') ?? '').trim()}`.trim(),
        email: String(fd.get('email') ?? '').trim(),
        mobile: String(fd.get('phone') ?? '').trim() || '+91 98000 00000',
        companyName: String(fd.get('company') ?? '').trim(),
        details: { source: 'Contact page', inquiryType: leadType, message: String(fd.get('message') ?? '').trim() },
        conversationSummary: String(fd.get('message') ?? '').trim(),
        consent: true,
      });
      setLastLeadId(lead.id);
      notify('success', `Inquiry logged (${lead.id}). Our team will respond within one business day.`);
      form.reset();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-blueprint-iso relative overflow-hidden py-16 text-white lg:py-20">
        <img src={images.operations} alt="EcoSource India operations" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#F2B57F]">
              India Procurement Desk
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">Contact EcoSource</h1>
            <p className="mt-4 max-w-2xl text-base text-forest-100/90">
              Speak with our team about biomass sourcing, supplier verification, logistics fleet onboarding, or biogas projects. Submissions create a tracked lead ID immediately.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-sm shadow-pop">
              <img src={images.operations} alt="Industrial coordination" className="h-52 w-full rounded-xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec-tint py-14">
        <div className="mx-auto max-w-[1150px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-1">
              <Reveal>
                <div className="sp-card p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Email</p>
                      <p className="text-sm font-semibold text-ink-900">{content.supportEmail}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={50}>
                <div className="sp-card p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Phone</p>
                      <p className="text-sm font-semibold text-ink-900">{content.supportPhone}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="sp-card p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Regional Desks</p>
                      <p className="text-sm font-semibold text-ink-900">Mumbai · New Delhi · Bengaluru</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-sage-200 bg-white p-6 shadow-card sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-semibold text-ink-900">Submit an Inquiry</h2>
                  {lastLeadId && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-forest-600" /> Reference: {lastLeadId}
                    </span>
                  )}
                </div>
                <Select
                  label="I am inquiring as a"
                  value={leadType}
                  onChange={(e) => setLeadType(e.target.value as LeadType)}
                  options={[
                    { value: 'buyer', label: 'Industrial Buyer / Biogas Client' },
                    { value: 'supplier', label: 'Biomass / Biofuel Supplier' },
                    { value: 'logistics', label: 'Bulk Logistics Partner' },
                  ]}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input label="First name" name="firstName" placeholder="Aarav" required />
                  <Input label="Last name" name="lastName" placeholder="Patel" required />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input label="Work email" name="email" type="email" placeholder="aarav@company.in" required />
                  <Input label="Mobile" name="phone" placeholder="+91 98250 11223" required />
                </div>
                <Input label="Company" name="company" placeholder="Bharat BioEnergy Pvt Ltd" required />
                <Textarea label="Message" name="message" rows={5} placeholder="Tell us about your feedstock volume, plant capacity, or transport routes..." required />
                <Button type="submit" loading={submitting} className="w-full sm:w-auto bg-[#E77817] hover:bg-[#cf6710]">Send Inquiry</Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
