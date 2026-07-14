import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface-canvas">
      <div className="max-w-md w-full text-center">
        <div className="relative mb-6">
          <p className="text-[120px] font-bold font-display bg-gradient-to-br from-brand-500 to-accent-500 bg-clip-text text-transparent leading-none">404</p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full bg-brand-500/10 blur-3xl" />
          </div>
        </div>
        <h1 className="text-2xl font-bold font-display text-ink-primary">Page not found</h1>
        <p className="text-sm text-ink-tertiary mt-2 mb-6">The page you're looking for doesn't exist or has been moved. Let's get you back on track.</p>
        <div className="flex items-center justify-center gap-3">
          <Button variant="secondary" icon={<ArrowLeft className="w-4 h-4" />} onClick={() => navigate(-1)}>Go back</Button>
          <Button icon={<Home className="w-4 h-4" />} onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </div>
      </div>
    </div>
  );
}
