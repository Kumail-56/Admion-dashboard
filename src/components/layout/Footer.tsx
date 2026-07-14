import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-line mt-8 px-6 py-5">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-tertiary">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span>© {new Date().getFullYear()} Nexus Admin. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/help" className="hover:text-ink-primary transition">Help</Link>
          <Link to="/settings" className="hover:text-ink-primary transition">Settings</Link>
          <span className="text-ink-muted">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
