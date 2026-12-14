import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, Check, X, ShieldCheck, MapPin, Factory, FileText } from 'lucide-react';
import { fetchOrganization, rejectOrganization, suspendOrganization, verifyOrganization } from '@/api';
import type { Organization } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, LoadingSkeleton, NotFoundState, VerificationBadge, Modal, Textarea, useToast } from '@/components/ui';

export function AdminVerificationDetailPage() {
  const { organizationId } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState('');

  useEffect(() => {
    fetchOrganization(organizationId!).then((org) => {
      setOrganization(org ?? null);
      setLoading(false);
    });
  }, [organizationId]);

  const handleVerify = async () => {
    setWorking(true);
    await verifyOrganization(organizationId!);
    setWorking(false);
    notify('success', `${organization?.name} has been verified.`);
    navigate('/app/admin/verification');
  };

  const handleReject = async () => {
    if (!reason.trim()) return;
    setWorking(true);
    await rejectOrganization(organizationId!, reason);
    setWorking(false);
    setRejectOpen(false);
    notify('success', `${organization?.name} verification was rejected.`);
    navigate('/app/admin/verification');
  };

  const handleSuspend = async () => {
    setWorking(true);
    await suspendOrganization(organizationId!);
    setWorking(false);
    notify('success', `${organization?.name} has been suspended.`);
    navigate('/app/admin/organizations');
  };

  if (loading) return <div className="space-y-4"><LoadingSkeleton className="h-8 w-1/3" /><LoadingSkeleton className="h-64 w-full" /></div>;
  if (!organization) return <NotFoundState />;

  return (
    <div>
      <PageHeader
        title="Verification Review"
        description={`Reviewing ${organization.name}`}
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Verification', to: '/app/admin/verification' }, { label: organization.name }]}
        actions={<Link to="/app/admin/verification"><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back</Button></Link>}
      />

      <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-forest-50"><Building2 className="h-6 w-6 text-forest-600" /></div>
          <div className="flex-1"><div className="flex items-center gap-2"><h2 className="text-lg font-semibold text-ink-900">{organization.name}</h2><VerificationBadge status={organization.verification} /></div><p className="text-sm text-ink-500 mt-1 flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {organization.location} · {organization.industry}</p></div>
          <div className="flex gap-2">{organization.verification === 'pending' && <><Button leftIcon={<Check className="h-4 w-4" />} loading={working} onClick={handleVerify}>Approve</Button><Button variant="danger" leftIcon={<X className="h-4 w-4" />} onClick={() => setRejectOpen(true)}>Reject</Button></>}{organization.verification === 'verified' && <Button variant="danger" loading={working} onClick={handleSuspend}>Suspend</Button>}</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5"><h3 className="text-sm font-semibold text-ink-900 mb-3 flex items-center gap-2"><FileText className="h-4 w-4 text-forest-600" /> Organization Statement</h3><p className="text-sm text-ink-600 leading-relaxed">{organization.description ?? 'No organization description provided.'}</p></div>
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5"><h3 className="text-sm font-semibold text-ink-900 mb-3 flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-forest-600" /> Submitted Certifications</h3>{organization.certifications?.length ? <div className="space-y-2">{organization.certifications.map((cert) => <div key={cert.id} className="flex items-center justify-between rounded-lg border border-sage-200 px-4 py-3"><div><p className="text-sm font-medium text-ink-800">{cert.name}</p><p className="text-xs text-ink-500">Issued by {cert.issuer}</p></div><span className="text-xs font-medium capitalize text-ink-600">{cert.status}</span></div>)}</div> : <p className="text-sm text-ink-500">No certifications submitted.</p>}</div>
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5"><h3 className="text-sm font-semibold text-ink-900 mb-3 flex items-center gap-2"><Factory className="h-4 w-4 text-forest-600" /> Facilities</h3>{organization.facilities?.length ? <div className="grid sm:grid-cols-2 gap-3">{organization.facilities.map((facility) => <div key={facility.id} className="rounded-lg border border-sage-200 p-4"><p className="text-sm font-medium text-ink-900">{facility.name}</p><p className="text-xs text-ink-500 mt-1">{facility.location}{facility.capacity ? ` · ${facility.capacity}` : ''}</p></div>)}</div> : <p className="text-sm text-ink-500">No facilities submitted.</p>}</div>
        </div>
        <div className="lg:col-span-1"><div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5"><h3 className="text-sm font-semibold text-ink-900 mb-3">Review Details</h3><dl className="space-y-2.5 text-sm"><div className="flex justify-between"><dt className="text-ink-500">Organization Type</dt><dd className="text-ink-800 font-medium capitalize">{organization.type}</dd></div><div className="flex justify-between"><dt className="text-ink-500">Country</dt><dd className="text-ink-800 font-medium">{organization.country}</dd></div><div className="flex justify-between"><dt className="text-ink-500">Materials Listed</dt><dd className="text-ink-800 font-medium">{organization.materialsCount}</dd></div><div className="flex justify-between"><dt className="text-ink-500">Submitted</dt><dd className="text-ink-800 font-medium">{new Date(organization.createdAt).toLocaleDateString()}</dd></div></dl></div></div>
      </div>

      <Modal open={rejectOpen} onClose={() => setRejectOpen(false)} title="Reject Verification" description="Provide a reason that will be shared with the organization." size="sm" footer={<><Button variant="outline" size="sm" onClick={() => setRejectOpen(false)}>Cancel</Button><Button variant="danger" size="sm" loading={working} disabled={!reason.trim()} onClick={handleReject}>Reject Verification</Button></>}><Textarea label="Reason" rows={4} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Explain what needs to be corrected..." /></Modal>
    </div>
  );
}
