import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  change?: number; // percentage, e.g. 12.4 or -3.1
  icon: ReactNode;
  accent?: 'brand' | 'accent' | 'warning' | 'danger' | 'info' | 'success';
  spark?: ReactNode;
  index?: number;
}

const accentMap = {
  brand: 'bg-brand-500/10 text-brand-500',
  accent: 'bg-accent-500/10 text-accent-500',
  warning: 'bg-amber-500/10 text-amber-500',
  danger: 'bg-rose-500/10 text-rose-500',
  info: 'bg-sky-500/10 text-sky-500',
  success: 'bg-brand-500/10 text-brand-500',
};

export function StatCard({ label, value, change, icon, accent = 'brand', spark, index = 0 }: StatCardProps) {
  const positive = (change ?? 0) >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="card p-5 hover:shadow-raised transition-shadow"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-ink-tertiary font-medium">{label}</p>
          <p className="text-2xl font-bold text-ink-primary font-display mt-1.5 tracking-tight">{value}</p>
        </div>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', accentMap[accent])}>
          {icon}
        </div>
      </div>
      <div className="flex items-center justify-between mt-3">
        {change !== undefined && (
          <div className="flex items-center gap-1 text-xs font-medium">
            <span className={cn('inline-flex items-center gap-0.5', positive ? 'text-brand-500' : 'text-rose-500')}>
              {positive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
              {Math.abs(change).toFixed(1)}%
            </span>
            <span className="text-ink-muted">vs last month</span>
          </div>
        )}
        {spark && <div className="w-20 h-8 -mb-1">{spark}</div>}
      </div>
    </motion.div>
  );
}
