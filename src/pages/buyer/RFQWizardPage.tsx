import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, FileText, Package, Truck, Users, ClipboardCheck, Plus, X, ArrowRight, ArrowLeft, Save, Send } from 'lucide-react';
import { materials as mockMaterials, organizations } from '@/mock';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, Input, Textarea, Select, useToast } from '@/components/ui';

const steps = [
  { key: 'basic', label: 'Basic Information', icon: FileText },
  { key: 'materials', label: 'Materials', icon: Package },
  { key: 'terms', label: 'Delivery & Terms', icon: Truck },
  { key: 'suppliers', label: 'Supplier Invitations', icon: Users },
  { key: 'review', label: 'Review & Publish', icon: ClipboardCheck },
];

interface LineItem {
  materialId: string;
  materialName: string;
  quantity: number;
  uom: string;
  targetUnitPrice?: number;
  description?: string;
}

export function RFQWizardPage() {
  const navigate = useNavigate();
  const { notify } = useToast();
  const [step, setStep] = useState(0);
  const [basic, setBasic] = useState({ title: '', description: '', deadline: '', targetDeliveryDate: '' });
  const [lines, setLines] = useState<LineItem[]>([]);
  const [terms, setTerms] = useState({ deliveryLocation: '', paymentTerms: 'Net 30', packagingRequirements: '', qualityRequirements: '' });
  const [invitedSuppliers, setInvitedSuppliers] = useState<string[]>([]);
  const [publishing, setPublishing] = useState(false);

  const suppliers = organizations.filter((o) => o.type === 'supplier');

  const canProceed = () => {
    if (step === 0) return basic.title && basic.deadline;
    if (step === 1) return lines.length > 0;
    if (step === 2) return terms.deliveryLocation;
    if (step === 3) return invitedSuppliers.length > 0;
    return true;
  };

  const addLine = () => {
    setLines([...lines, { materialId: '', materialName: '', quantity: 1, uom: 'tonne' }]);
  };
  const removeLine = (i: number) => setLines(lines.filter((_, idx) => idx !== i));
  const updateLine = (i: number, field: keyof LineItem, value: string | number) => {
    setLines(lines.map((l, idx) => {
      if (idx !== i) return l;
      const updated = { ...l, [field]: value };
      if (field === 'materialId') {
        const mat = mockMaterials.find((m) => m.id === value);
        if (mat) {
          updated.materialName = mat.name;
          updated.uom = mat.uom;
        }
      }
      return updated;
    }));
  };

  const toggleSupplier = (id: string) => {
    setInvitedSuppliers((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  };

  const handlePublish = (asDraft: boolean) => {
    setPublishing(true);
    setTimeout(() => {
      setPublishing(false);
      notify('success', asDraft ? 'RFQ saved as draft.' : 'RFQ published and sent to suppliers.');
      navigate('/app/rfqs');
    }, 800);
  };

  return (
    <div>
      <PageHeader
        title="Create RFQ"
        description="Build a structured Request for Quotation and invite verified suppliers."
        breadcrumb={[{ label: 'Dashboard', to: '/app/dashboard' }, { label: 'RFQs', to: '/app/rfqs' }, { label: 'New RFQ' }]}
      />

      {/* Stepper */}
      <div className="mb-8">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-2">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setStep(i)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  i === step ? 'bg-forest-600 text-white' :
                  i < step ? 'bg-forest-50 text-forest-700' : 'bg-sage-100 text-ink-500'
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{i + 1}</span>
              </button>
              {i < steps.length - 1 && <div className={`h-px w-6 ${i < step ? 'bg-forest-300' : 'bg-sage-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-6">
        {/* Step 1: Basic */}
        {step === 0 && (
          <div className="space-y-4 max-w-2xl">
            <Input label="RFQ Title" value={basic.title} onChange={(e) => setBasic({ ...basic, title: e.target.value })} placeholder="e.g. Annual biomass fuel supply for Munich plant" required />
            <Textarea label="Description" rows={4} value={basic.description} onChange={(e) => setBasic({ ...basic, description: e.target.value })} placeholder="Describe your sourcing requirements..." />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Quote Deadline" type="date" value={basic.deadline} onChange={(e) => setBasic({ ...basic, deadline: e.target.value })} required />
              <Input label="Target Delivery Date" type="date" value={basic.targetDeliveryDate} onChange={(e) => setBasic({ ...basic, targetDeliveryDate: e.target.value })} />
            </div>
          </div>
        )}

        {/* Step 2: Materials */}
        {step === 1 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-ink-500">Select materials from the marketplace and specify quantities.</p>
              <Button size="sm" variant="outline" leftIcon={<Plus className="h-4 w-4" />} onClick={addLine}>Add Material</Button>
            </div>
            <div className="space-y-4">
              {lines.map((line, i) => (
                <div key={i} className="rounded-lg border border-sage-200 p-4">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-semibold text-ink-400 uppercase">Line {i + 1}</span>
                    {lines.length > 1 && (
                      <button onClick={() => removeLine(i)} className="text-ink-400 hover:text-red-600 transition-colors"><X className="h-4 w-4" /></button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <Select label="Material" value={line.materialId} onChange={(e) => updateLine(i, 'materialId', e.target.value)} options={[{ value: '', label: 'Select...' }, ...mockMaterials.map((m) => ({ value: m.id, label: m.name }))]} />
                    <Input label="Quantity" type="number" value={line.quantity} onChange={(e) => updateLine(i, 'quantity', Number(e.target.value))} />
                    <Input label="UOM" value={line.uom} onChange={(e) => updateLine(i, 'uom', e.target.value)} />
                    <Input label="Target Unit Price" type="number" value={line.targetUnitPrice ?? ''} onChange={(e) => updateLine(i, 'targetUnitPrice', Number(e.target.value))} />
                  </div>
                  <Textarea label="Line Description" rows={2} className="mt-3" value={line.description ?? ''} onChange={(e) => updateLine(i, 'description', e.target.value)} placeholder="Additional specifications for this line..." />
                </div>
              ))}
              {lines.length === 0 && (
                <div className="text-center py-8 border-2 border-dashed border-sage-200 rounded-lg">
                  <Package className="h-8 w-8 text-ink-300 mx-auto mb-2" />
                  <p className="text-sm text-ink-500">No materials added yet. Click "Add Material" to get started.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Terms */}
        {step === 2 && (
          <div className="space-y-4 max-w-2xl">
            <Input label="Delivery Location" value={terms.deliveryLocation} onChange={(e) => setTerms({ ...terms, deliveryLocation: e.target.value })} placeholder="e.g. Munich, Germany" required />
            <Select label="Payment Terms" value={terms.paymentTerms} onChange={(e) => setTerms({ ...terms, paymentTerms: e.target.value })} options={[{ value: 'Net 15', label: 'Net 15' }, { value: 'Net 30', label: 'Net 30' }, { value: 'Net 45', label: 'Net 45' }, { value: 'Net 60', label: 'Net 60' }, { value: 'Prepaid', label: 'Prepaid' }]} />
            <Textarea label="Packaging Requirements" rows={3} value={terms.packagingRequirements} onChange={(e) => setTerms({ ...terms, packagingRequirements: e.target.value })} placeholder="e.g. Big bags (1 tonne) or pallets..." />
            <Textarea label="Quality Requirements" rows={3} value={terms.qualityRequirements} onChange={(e) => setTerms({ ...terms, qualityRequirements: e.target.value })} placeholder="e.g. ENplus A1 certified, moisture < 8%..." />
          </div>
        )}

        {/* Step 4: Suppliers */}
        {step === 3 && (
          <div>
            <p className="text-sm text-ink-500 mb-4">Search and invite verified suppliers to submit quotations.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {suppliers.map((s) => {
                const selected = invitedSuppliers.includes(s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => toggleSupplier(s.id)}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      selected ? 'border-forest-400 bg-forest-50 shadow-soft' : 'border-sage-200 bg-white hover:border-forest-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink-900 truncate">{s.name}</p>
                        <p className="text-xs text-ink-500 mt-0.5">{s.location}</p>
                        <p className="text-xs text-ink-500">{s.materialsCount} materials</p>
                      </div>
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${selected ? 'border-forest-600 bg-forest-600' : 'border-sage-300'}`}>
                        {selected && <Check className="h-3 w-3 text-white" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: Review */}
        {step === 4 && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h3 className="text-sm font-semibold text-ink-900 mb-3">Basic Information</h3>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-ink-500">Title</dt><dd className="text-ink-800 font-medium mt-0.5">{basic.title || '—'}</dd></div>
                <div><dt className="text-ink-500">Deadline</dt><dd className="text-ink-800 font-medium mt-0.5">{basic.deadline || '—'}</dd></div>
                <div><dt className="text-ink-500">Target Delivery</dt><dd className="text-ink-800 font-medium mt-0.5">{basic.targetDeliveryDate || '—'}</dd></div>
              </dl>
              {basic.description && <p className="mt-2 text-sm text-ink-600">{basic.description}</p>}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink-900 mb-3">Materials ({lines.length})</h3>
              <div className="rounded-lg border border-sage-200 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-sage-50/50 border-b border-sage-200">
                    <tr><th className="px-4 py-2 text-left text-xs font-semibold uppercase text-ink-500">Material</th><th className="px-4 py-2 text-right text-xs font-semibold uppercase text-ink-500">Qty</th><th className="px-4 py-2 text-right text-xs font-semibold uppercase text-ink-500">Target Price</th></tr>
                  </thead>
                  <tbody className="divide-y divide-sage-100">
                    {lines.map((l, i) => (
                      <tr key={i}><td className="px-4 py-2.5 text-ink-800">{l.materialName || '—'}</td><td className="px-4 py-2.5 text-right text-ink-600">{l.quantity} {l.uom}</td><td className="px-4 py-2.5 text-right text-ink-600">{l.targetUnitPrice ? `$${l.targetUnitPrice}` : '—'}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink-900 mb-3">Delivery & Terms</h3>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-ink-500">Delivery Location</dt><dd className="text-ink-800 font-medium mt-0.5">{terms.deliveryLocation || '—'}</dd></div>
                <div><dt className="text-ink-500">Payment Terms</dt><dd className="text-ink-800 font-medium mt-0.5">{terms.paymentTerms}</dd></div>
              </dl>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink-900 mb-3">Invited Suppliers ({invitedSuppliers.length})</h3>
              <div className="flex flex-wrap gap-2">
                {invitedSuppliers.map((id) => {
                  const s = suppliers.find((o) => o.id === id);
                  return s ? <span key={id} className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-sm text-forest-700">{s.name}</span> : null;
                })}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between border-t border-sage-200 pt-5">
          <Button variant="ghost" leftIcon={<ArrowLeft className="h-4 w-4" />} onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0}>
            Back
          </Button>
          <div className="flex gap-2">
            {step < steps.length - 1 ? (
              <Button rightIcon={<ArrowRight className="h-4 w-4" />} onClick={() => canProceed() && setStep(step + 1)} disabled={!canProceed()}>
                Continue
              </Button>
            ) : (
              <>
                <Button variant="outline" leftIcon={<Save className="h-4 w-4" />} onClick={() => handlePublish(true)} loading={publishing}>Save Draft</Button>
                <Button leftIcon={<Send className="h-4 w-4" />} onClick={() => handlePublish(false)} loading={publishing}>Publish & Send RFQ</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
