import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Building2, ShoppingBag, Package, Truck, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { completeOnboarding, getSupplier, updateOrganization } from '@/data/store';
import { homeForRole } from '@/utils/roles';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, Input, Textarea, useToast } from '@/components/ui';
import type { UserRole } from '@/types';

export function OnboardingPage() {
  const { user, updateUser, switchRole } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const org = user?.organizationId ? getSupplier(user.organizationId) : undefined;
  const availableRoles = (user?.roles?.length ? user.roles : [user?.role ?? 'buyer']).filter((r) => r !== 'admin') as UserRole[];
  const [startRole, setStartRole] = useState<UserRole>(user?.role ?? availableRoles[0] ?? 'buyer');
  const [industry, setIndustry] = useState(org?.industry ?? user?.businessType ?? '');
  const [description, setDescription] = useState(org?.description ?? '');
  const [facilityName, setFacilityName] = useState(org?.facilities?.[0]?.name ?? '');
  const [facilityCapacity, setFacilityCapacity] = useState(org?.facilities?.[0]?.capacity ?? '');
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (user.organizationId) {
        updateOrganization(
          user.organizationId,
          {
            industry: industry.trim() || org?.industry,
            description: description.trim() || undefined,
            facilities: facilityName.trim()
              ? [{ id: 'fac-1', name: facilityName.trim(), location: user.address ?? org?.location ?? '', capacity: facilityCapacity.trim() || undefined }]
              : org?.facilities,
          },
          user.name
        );
      }
      const updated = completeOnboarding(user.id);
      if (updated) {
        const nextUser = { ...updated, role: startRole };
        updateUser(nextUser);
      } else {
        switchRole(startRole);
      }
      notify('success', 'Onboarding completed! Welcome to your workspace.');
      navigate(homeForRole(startRole));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title={`Welcome to EcoSource, ${user.name.split(' ')[0]}`}
        description="Your email and mobile number are verified. Complete your organization setup to enter your dashboard."
        breadcrumb={[{ label: 'Onboarding' }]}
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-2.5 rounded-xl border border-forest-200 bg-forest-50 p-3.5 text-sm text-forest-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-600" />
          <span>Email verified ({user.email})</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-forest-200 bg-forest-50 p-3.5 text-sm text-forest-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-600" />
          <span>Mobile verified ({user.countryCode ?? '+91'} {user.phone})</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-sage-200 bg-white p-3.5 text-sm text-ink-700">
          <Building2 className="h-4 w-4 shrink-0 text-forest-600" />
          <span className="truncate">{user.organizationName ?? 'Organisation'}</span>
        </div>
      </div>

      <form onSubmit={handleFinish} className="space-y-6 rounded-xl border border-sage-200 bg-white p-6 shadow-soft">
        {availableRoles.length > 1 && (
          <div>
            <p className="text-sm font-semibold text-ink-900 mb-2">Choose your starting workspace</p>
            <p className="text-xs text-ink-500 mb-3">Your account supports multiple roles. You can switch anytime from the sidebar.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {availableRoles.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setStartRole(r)}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                    startRole === r ? 'border-forest-600 bg-forest-50 ring-2 ring-forest-200' : 'border-sage-200 hover:bg-sage-50'
                  }`}
                >
                  {r === 'buyer' ? <ShoppingBag className="h-5 w-5 text-forest-700" /> : r === 'supplier' ? <Package className="h-5 w-5 text-forest-700" /> : <Truck className="h-5 w-5 text-forest-700" />}
                  <div>
                    <p className="text-sm font-semibold text-ink-900 capitalize">{r === 'supplier' ? 'Seller / Supplier Portal' : `${r} Portal`}</p>
                    <p className="text-xs text-ink-500">
                      {r === 'buyer' ? 'Source materials, post RFQs & manage POs' : r === 'supplier' ? 'List products, quote RFQs & fulfill orders' : 'Accept jobs & update deliveries'}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Primary industry / sector"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="e.g. Textile Dyeing, Biomass Briquettes, Bulk Transport"
          />
          <Input
            label="Primary plant / depot / hub name"
            value={facilityName}
            onChange={(e) => setFacilityName(e.target.value)}
            placeholder="e.g. Surat Mill Unit 1 or Ludhiana Yard"
          />
          <Input
            label="Capacity / fleet size (optional)"
            value={facilityCapacity}
            onChange={(e) => setFacilityCapacity(e.target.value)}
            placeholder="e.g. 500 MT/month or 8 tipper trucks"
            className="sm:col-span-2"
          />
          <Textarea
            label="Organization overview (optional)"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your procurement requirements, materials supplied, or operating routes..."
            className="sm:col-span-2"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sage-100 pt-4">
          <p className="text-xs text-ink-500">
            {availableRoles.includes('supplier')
              ? 'Note: New seller organizations start as pending verification until admin reviews documents.'
              : 'You can update these details anytime in Settings.'}
          </p>
          <Button type="submit" loading={saving} rightIcon={<ArrowRight className="h-4 w-4" />}>
            Go to {startRole === 'supplier' ? 'Supplier' : startRole === 'logistics' ? 'Logistics' : 'Buyer'} Dashboard
          </Button>
        </div>
      </form>
    </div>
  );
}
