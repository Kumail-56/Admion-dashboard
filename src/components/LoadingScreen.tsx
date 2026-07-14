import { Sparkles } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-canvas">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
            <Sparkles className="w-7 h-7 text-white animate-pulse-soft" />
          </div>
          <div className="absolute inset-0 rounded-2xl bg-brand-500/30 blur-xl animate-pulse-soft" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        <p className="text-sm text-ink-tertiary">Loading your dashboard…</p>
      </div>
    </div>
  );
}
