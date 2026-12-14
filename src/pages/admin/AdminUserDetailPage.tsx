import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Building2, Shield } from 'lucide-react';
import { fetchUsers } from '@/api';
import type { User } from '@/types';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, LoadingSkeleton, NotFoundState, Badge } from '@/components/ui';

export function AdminUserDetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers().then((users) => {
      setUser(users.find((u) => u.id === id) ?? null);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-4">
        <LoadingSkeleton className="h-8 w-1/3" />
        <LoadingSkeleton className="h-48 w-full" />
      </div>
    );
  }
  if (!user) return <NotFoundState />;

  return (
    <div>
      <PageHeader
        title={user.name}
        breadcrumb={[{ label: 'Admin Dashboard', to: '/app/admin/dashboard' }, { label: 'Users', to: '/app/admin/users' }, { label: user.name }]}
        actions={<Link to="/app/admin/users"><Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>Back</Button></Link>}
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* User profile */}
          <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-100 text-forest-700 text-lg font-semibold">{user.initials}</div>
              <div>
                <h2 className="text-lg font-semibold text-ink-900">{user.name}</h2>
                <p className="text-sm text-ink-500 flex items-center gap-1.5"><Mail className="h-4 w-4" /> {user.email}</p>
              </div>
            </div>
          </div>

          {/* Roles & permissions */}
          <div className="rounded-xl border border-sage-200 bg-white p-5 shadow-soft">
            <h3 className="text-sm font-semibold text-ink-900 mb-3 flex items-center gap-2"><Shield className="h-4 w-4 text-forest-600" /> Roles & Permissions</h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500">Role</dt><dd><Badge variant={user.role === 'admin' ? 'amber' : user.role === 'supplier' ? 'teal' : 'blue'}>{user.role}</Badge></dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Account Status</dt><dd><Badge variant={user.status === 'active' ? 'green' : 'gray'}>{user.status}</Badge></dd></div>
            </dl>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-sage-200 bg-white shadow-soft p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Account Details</h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-500">User ID</dt><dd className="text-ink-800 font-medium">{user.id}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Organization</dt><dd className="text-ink-800 font-medium flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" /> {user.organizationName ?? '—'}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-500">Created</dt><dd className="text-ink-800 font-medium">{new Date(user.createdAt).toLocaleDateString()}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
