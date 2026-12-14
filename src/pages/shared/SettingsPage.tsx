import { useState } from 'react';
import { ShieldCheck, KeyRound, Building2, RotateCcw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { changeUserPassword, getSupplier, resetDemoData, updateUserProfile } from '@/data/store';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ConfirmDialog, Input, Select, VerificationBadge, useToast } from '@/components/ui';

const businessTypes = [
  { value: 'Private Limited', label: 'Private Limited' },
  { value: 'LLP', label: 'LLP' },
  { value: 'Partnership', label: 'Partnership' },
  { value: 'Proprietorship', label: 'Proprietorship' },
  { value: 'Co-operative', label: 'Co-operative' },
  { value: 'Public Limited', label: 'Public Limited' },
];

export function SettingsPage() {
  const { user, updateUser, signOut } = useAuth();
  const { notify } = useToast();
  const org = user?.organizationId ? getSupplier(user.organizationId) : undefined;

  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [countryCode, setCountryCode] = useState(user?.countryCode ?? '+91');
  const [organizationName, setOrganizationName] = useState(user?.organizationName ?? '');
  const [businessType, setBusinessType] = useState(user?.businessType ?? 'Private Limited');
  const [address, setAddress] = useState(user?.address ?? org?.address ?? '');
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPass, setSavingPass] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  if (!user) return null;

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const updated = updateUserProfile(user.id, {
        name: name.trim(),
        phone: phone.trim(),
        countryCode: countryCode.trim(),
        organizationName: organizationName.trim(),
        businessType,
        address: address.trim(),
      });
      updateUser({ ...updated, role: user.role });
      notify('success', 'Profile and organization settings saved.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      notify('error', 'New passwords do not match.');
      return;
    }
    setSavingPass(true);
    try {
      changeUserPassword(user.id, currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      notify('success', 'Password updated.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Unable to update password.');
    } finally {
      setSavingPass(false);
    }
  };

  const handleResetDemo = async () => {
    resetDemoData();
    setResetOpen(false);
    notify('info', 'Demo store reset to Indian seed data. Please sign in again.');
    await signOut();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Account & Workspace Settings"
        description="Manage your contact details, organization profile, and credentials."
        breadcrumb={[{ label: 'Settings' }]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={saveProfile} className="lg:col-span-2 space-y-4 rounded-xl border border-sage-200 bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between border-b border-sage-100 pb-3">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-forest-600" />
              <h2 className="text-sm font-semibold text-ink-900">Profile & Organization</h2>
            </div>
            {org && <VerificationBadge status={org.verification} />}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Email" value={user.email} disabled hint="Email cannot be changed in demo mode." />
            <div className="grid grid-cols-[88px_1fr] gap-2">
              <Input label="Code" value={countryCode} onChange={(e) => setCountryCode(e.target.value)} />
              <Input label="Mobile" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <Select label="Business type" value={businessType} onChange={(e) => setBusinessType(e.target.value)} options={businessTypes} />
            <Input label="Organization name" value={organizationName} onChange={(e) => setOrganizationName(e.target.value)} className="sm:col-span-2" />
            <Input label="Registered address" value={address} onChange={(e) => setAddress(e.target.value)} className="sm:col-span-2" />
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" loading={savingProfile}>Save Profile</Button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="h-4 w-4 text-forest-600" />
              <h2 className="text-sm font-semibold text-ink-900">Verification & Roles</h2>
            </div>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-500">Active workspace</dt>
                <dd className="font-medium capitalize text-ink-900">{user.role}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Permitted roles</dt>
                <dd className="font-medium capitalize text-ink-900">{(user.roles ?? [user.role]).join(', ')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Email OTP</dt>
                <dd className="font-medium text-forest-700">{user.emailVerified ? 'Verified' : 'Pending'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-500">Mobile OTP</dt>
                <dd className="font-medium text-forest-700">{user.mobileVerified ? 'Verified' : 'Pending'}</dd>
              </div>
            </dl>
          </div>

          <form onSubmit={savePassword} className="space-y-3 rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2 mb-1">
              <KeyRound className="h-4 w-4 text-forest-600" />
              <h2 className="text-sm font-semibold text-ink-900">Change Password</h2>
            </div>
            <Input label="Current password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
            <Input label="New password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            <Input label="Confirm new password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            <Button type="submit" variant="outline" loading={savingPass} className="w-full">Update Password</Button>
          </form>

          <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2 mb-2">
              <RotateCcw className="h-4 w-4 text-amber-600" />
              <h2 className="text-sm font-semibold text-ink-900">Demo Storage</h2>
            </div>
            <p className="text-xs text-ink-500 mb-3">Reset localStorage back to the initial Indian sample data.</p>
            <Button type="button" variant="outline" size="sm" onClick={() => setResetOpen(true)}>Reset Demo Data</Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleResetDemo}
        title="Reset Demo Data?"
        confirmLabel="Reset & Sign Out"
        destructive
        message="This clears any newly created RFQs, products, orders, shipments, leads, and accounts in localStorage and restores the original Indian seed records."
      />
    </div>
  );
}
