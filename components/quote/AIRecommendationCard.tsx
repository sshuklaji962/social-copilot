'use client';

import { Sparkles, Activity } from 'lucide-react';
import type { AIRecommendation } from '@/types/quote';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';

interface AIRecommendationCardProps {
  recommendation: AIRecommendation;
}

export default function AIRecommendationCard({ recommendation }: AIRecommendationCardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'medium': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'critical': return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-[#1F4E79] text-white shadow-lg">
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-6 py-4">
        <Sparkles className="size-5 text-amber-400" />
        <h3 className="font-bold tracking-tight">AI Recommended Plan</h3>
        
        <span className={cn(
          "ml-auto inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider",
          getRiskColor(recommendation.riskLevel)
        )}>
          <Activity className="size-3" />
          {recommendation.riskLevel} Risk
        </span>
      </div>
      
      <div className="p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-white/70">Top Match</p>
            <h2 className="mt-1 text-4xl font-extrabold">{recommendation.recommendedPlan} Coverage</h2>
            <div className="mt-3 flex items-center gap-2 text-lg text-emerald-400">
              <span className="font-semibold text-white/90">Suggested Sum Insured:</span>
              <span className="font-bold">{formatCurrency(recommendation.recommendedSumInsured)}</span>
            </div>
          </div>
          
          <div className="w-full rounded-xl bg-white/10 p-4 backdrop-blur-sm md:w-64 md:text-right">
            <div className="mb-2 flex justify-between text-sm md:justify-end md:gap-3">
              <span className="text-white/80">Confidence Score</span>
              <span className="font-bold text-white">{recommendation.confidenceScore}%</span>
            </div>
            <Progress 
              value={recommendation.confidenceScore} 
              className="h-2 bg-white/20 [&>div]:bg-amber-400" 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
