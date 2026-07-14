import { formatCurrency, formatNumber } from '../../lib/utils';

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  currency?: boolean;
}

export function ChartTooltip({ active, payload, label, currency }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="card-raised px-3 py-2 shadow-pop text-xs">
      {label !== undefined && label !== '' && <p className="font-semibold text-ink-primary mb-1">{label}</p>}
      <div className="space-y-1">
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-ink-tertiary">{p.name}:</span>
            <span className="font-semibold text-ink-primary">
              {currency ? formatCurrency(Number(p.value)) : formatNumber(Number(p.value))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
