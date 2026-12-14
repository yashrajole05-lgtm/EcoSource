import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { requestPasswordReset } from '@/data/store';
import { EcoSourceLogo } from '@/components/brand/EcoSourceLogo';
import { Button, Input, useToast } from '@/components/ui';

const DEV = import.meta.env.DEV;

export function ForgotPasswordPage() {
  const { notify } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = requestPasswordReset(email.trim());
      if (!result.exists) {
        notify('success', 'If an account exists for this email, a reset code has been issued.');
        return;
      }
      setOtp(result.otp);
      notify('success', 'Reset code issued. Continue to set a new password.');
      navigate('/reset-password', { state: { email: email.trim(), devOtp: DEV ? result.otp : undefined } });
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not start reset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sage-50 p-6">
      <div className="w-full max-w-sm">
        <Link to="/" className="flex mb-6 justify-center">
          <EcoSourceLogo variant="vertical" theme="light" showTagline size="md" />
        </Link>
        <div className="rounded-xl border border-sage-200 bg-white p-6 shadow-soft">
          <h1 className="text-xl font-bold text-ink-900">Reset your password</h1>
          <p className="mt-1.5 text-sm text-ink-500">We will issue a one-time code for this email. In development the code is shown on the next screen.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input label="Work email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Button type="submit" loading={loading} className="w-full">Send reset code</Button>
          </form>
          {DEV && otp && <p className="mt-3 text-xs text-amber-800">Development OTP: {otp}</p>}
          <p className="mt-6 text-center text-sm"><Link to="/login" className="font-medium text-forest-700">Back to sign in</Link></p>
        </div>
      </div>
    </div>
  );
}
