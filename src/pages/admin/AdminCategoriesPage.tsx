import { useState } from 'react';
import { FolderTree, Plus, Pencil } from 'lucide-react';
import { listCategories, saveCategory } from '@/data/store';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge, Button, Input, Modal, Textarea, useToast } from '@/components/ui';
import type { ProductCategory } from '@/types';

export function AdminCategoriesPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const [categories, setCategories] = useState(() => listCategories(true));
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ id: '', name: '', slug: '', description: '', image: '', active: true });

  const reload = () => setCategories(listCategories(true));

  const openNew = () => {
    setForm({ id: '', name: '', slug: '', description: '', image: '', active: true });
    setOpen(true);
  };

  const openEdit = (c: ProductCategory) => {
    setForm({ id: c.id, name: c.name, slug: c.slug, description: c.description, image: c.image, active: c.active });
    setOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    saveCategory(
      {
        id: form.id || undefined,
        name: form.name.trim(),
        slug: form.slug.trim() || form.name.trim().toLowerCase().replace(/\s+/g, '-'),
        description: form.description.trim(),
        image: form.image.trim(),
        active: form.active,
      },
      user?.name ?? 'Admin User'
    );
    reload();
    setOpen(false);
    notify('success', form.id ? 'Category updated.' : 'Category created.');
  };

  const toggleActive = (c: ProductCategory) => {
    saveCategory({ ...c, active: !c.active }, user?.name ?? 'Admin User');
    reload();
    notify('info', `${c.name} marked ${!c.active ? 'active' : 'inactive'}.`);
  };

  return (
    <div>
      <PageHeader
        title="Category Management"
        description="Manage marketplace material categories shown to buyers and sellers."
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Categories' }]}
        actions={<Button leftIcon={<Plus className="h-4 w-4" />} onClick={openNew}>Add Category</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div key={c.id} className="overflow-hidden rounded-xl border border-sage-200 bg-white shadow-soft flex flex-col">
            {c.image ? (
              <img src={c.image} alt={c.name} className="h-36 w-full object-cover" />
            ) : (
              <div className="flex h-36 w-full items-center justify-center bg-sage-100 text-ink-400">
                <FolderTree className="h-7 w-7" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-ink-900">{c.name}</h3>
                <Badge variant={c.active ? 'green' : 'gray'}>{c.active ? 'Active' : 'Inactive'}</Badge>
              </div>
              <p className="mt-1 text-xs font-mono text-ink-400">/{c.slug}</p>
              <p className="mt-2 flex-1 text-sm text-ink-600">{c.description || 'No description'}</p>
              <div className="mt-4 flex gap-2 border-t border-sage-100 pt-3">
                <Button size="sm" variant="outline" leftIcon={<Pencil className="h-3.5 w-3.5" />} onClick={() => openEdit(c)}>
                  Edit
                </Button>
                <Button size="sm" variant="ghost" onClick={() => toggleActive(c)}>
                  {c.active ? 'Disable' : 'Enable'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={form.id ? 'Edit Category' : 'Add Category'}>
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Category name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated if blank" />
          <Textarea label="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Input label="Image URL (optional)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
            Active in marketplace
          </label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Save Category</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
