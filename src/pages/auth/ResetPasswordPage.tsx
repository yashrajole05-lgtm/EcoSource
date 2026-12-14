import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { resetPassword } from '@/data/store';
import { EcoSourceLogo } from '@/components/brand/EcoSourceLogo';
import { Button, Input, useToast } from '@/components/ui';

const DEV = import.meta.env.DEV;

export function ResetPasswordPage() {
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state ?? {}) as { email?: string; devOtp?: string };
  const [email, setEmail] = useState(state.email ?? '');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      notify('error', 'Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      notify('error', 'Password must be at least 8 characters.');
      return;
    }
    setLoading(true);
    try {
      resetPassword(email.trim(), otp, password, false);
      notify('success', 'Password updated. Please sign in.');
      navigate('/login');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Reset failed.');
    } finally {
      setLoading(false);
    }
  };

  const bypass = () => {
    if (!DEV) return;
    try {
      resetPassword(email.trim(), '', password, true);
      notify('success', 'Development bypass applied. Please sign in.');
      navigate('/login');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Bypass failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sage-50 p-6">
      <div className="w-full max-w-sm">
        <Link to="/" className="flex mb-6 justify-center">
          <EcoSourceLogo variant="vertical" theme="light" showTagline size="md" />
        </Link>
        <div className="rounded-xl border border-sage-200 bg-white p-6 shadow-soft">
          <h1 className="text-xl font-bold text-ink-900">Set a new password</h1>
          {DEV && state.devOtp && (
            <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
              Development only. Reset OTP: <span className="font-mono">{state.devOtp}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input label="Reset OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required />
            <Input label="New password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Input label="Confirm password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            <Button type="submit" loading={loading} className="w-full">Reset password</Button>
          </form>
          {DEV && <Button type="button" variant="outline" className="mt-3 w-full" onClick={bypass}>Development bypass</Button>}
          <p className="mt-6 text-center text-sm"><Link to="/login" className="font-medium text-forest-700">Back to sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
