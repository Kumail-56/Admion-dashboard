import type { ReactNode } from 'react';
import { Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-500/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
            <div><p className="font-bold font-display text-lg leading-tight">Nexus</p><p className="text-xs text-white/60 leading-tight">Admin Suite</p></div>
          </div>
          <div className="max-w-md">
            <h1 className="text-4xl font-bold font-display leading-tight mb-4">The control center for your growing business.</h1>
            <p className="text-white/70 text-lg leading-relaxed">Track revenue, manage customers, and scale operations — all from one beautifully designed dashboard.</p>
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { icon: TrendingUp, label: 'Revenue', value: '+12.5%' },
                { icon: Users, label: 'Users', value: '7,080' },
                { icon: Zap, label: 'Uptime', value: '99.9%' },
              ].map((s) => (
                <div key={s.label} className="bg-white/10 backdrop-blur rounded-xl p-3">
                  <s.icon className="w-4 h-4 text-white/80 mb-2" />
                  <p className="text-lg font-bold font-display">{s.value}</p>
                  <p className="text-xs text-white/60">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/50"><ShieldCheck className="w-4 h-4" /> SOC 2 compliant · End-to-end encrypted</div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-surface-canvas">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}

import { Users } from 'lucide-react';
