'use client';

import { ShieldAlert, AlertTriangle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RiskFactor } from '@/types/quote';

interface RiskFactorCardProps {
  factor: RiskFactor;
}

export default function RiskFactorCard({ factor }: RiskFactorCardProps) {
  const getImpactStyles = (impact: string) => {
    switch (impact) {
      case 'low': return { bg: 'bg-emerald-50 border-emerald-100', text: 'text-emerald-700', icon: <ShieldAlert className="size-5 text-emerald-600" /> };
      case 'medium': return { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800', icon: <AlertCircle className="size-5 text-amber-600" /> };
      case 'high': return { bg: 'bg-rose-50 border-rose-200', text: 'text-rose-800', icon: <AlertTriangle className="size-5 text-rose-600" /> };
      default: return { bg: 'bg-slate-50 border-slate-200', text: 'text-slate-700', icon: <AlertCircle className="size-5 text-slate-500" /> };
    }
  };

  const styles = getImpactStyles(factor.impact);

  return (
    <div className={cn("flex flex-col gap-3 rounded-xl border p-5 transition-all hover:shadow-sm", styles.bg)}>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
          {styles.icon}
        </div>
        <div>
          <h4 className={cn("font-bold", styles.text)}>{factor.factor}</h4>
          <span className="text-xs font-semibold uppercase tracking-wider opacity-70">
            {factor.impact} Impact
          </span>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">
        {factor.description}
      </p>
    </div>
  );
}
