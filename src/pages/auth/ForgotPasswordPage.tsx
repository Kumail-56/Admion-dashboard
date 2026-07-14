import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Request failed';
      setError(msg === 'auth/user-not-found' ? 'No account found with this email.' : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="lg:hidden flex items-center gap-2 mb-8">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center"><Sparkles className="w-5 h-5 text-white" /></div>
        <p className="font-bold font-display text-lg text-ink-primary">Nexus Admin</p>
      </div>

      {sent ? (
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center mx-auto mb-4"><CheckCircle2 className="w-7 h-7" /></div>
          <h1 className="text-2xl font-bold font-display text-ink-primary">Check your email</h1>
          <p className="text-sm text-ink-tertiary mt-2 mb-6">We've sent a password reset link to <span className="font-medium text-ink-primary">{email}</span>. Follow the link to reset your password.</p>
          <Button className="w-full" onClick={() => navigate('/login')}>Back to sign in</Button>
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-bold font-display text-ink-primary">Forgot password?</h1>
          <p className="text-sm text-ink-tertiary mt-1.5 mb-6">No worries — enter your email and we'll send a reset link.</p>

          {error && <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-sm text-rose-600 dark:text-rose-400">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="input pl-10" />
              </div>
            </div>
            <Button type="submit" className="w-full" loading={loading} iconRight={<ArrowRight className="w-4 h-4" />}>Send reset link</Button>
          </form>

          <Link to="/login" className="flex items-center justify-center gap-1.5 text-sm text-ink-tertiary hover:text-ink-primary mt-6 transition">
            <ArrowLeft className="w-4 h-4" /> Back to sign in
          </Link>
        </>
      )}
    </AuthLayout>
  );
}
