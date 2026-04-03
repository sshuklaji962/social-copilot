'use client';

import { Lightbulb, Info } from 'lucide-react';

interface CoverageGapsPanelProps {
  coverageGaps: string[];
  suggestions: string[];
}

export default function CoverageGapsPanel({ coverageGaps, suggestions }: CoverageGapsPanelProps) {
  if (coverageGaps.length === 0 && suggestions.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
        <h3 className="font-bold text-[#1F4E79] flex items-center gap-2">
          <Info className="size-5" />
          Coverage Needs & Suggestions
        </h3>
      </div>
      
      <div className="p-6">
        {coverageGaps.length > 0 && (
          <div className="mb-6">
            <h4 className="mb-3 text-sm font-semibold text-slate-700 uppercase tracking-widest">Identified Gaps</h4>
            <ul className="space-y-2">
              {coverageGaps.map((gap, i) => (
                <li key={i} className="flex items-start gap-3 rounded-lg bg-rose-50/50 px-4 py-3 text-sm text-slate-700">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-rose-200 text-[10px] font-bold text-rose-700">!</span>
                  {gap}
                </li>
              ))}
            </ul>
          </div>
        )}

        {suggestions.length > 0 && (
          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-700 uppercase tracking-widest">AI Suggestions</h4>
            <ul className="space-y-3">
              {suggestions.map((suggestion, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 size-5 shrink-0 text-amber-500" />
                  <span className="text-sm leading-relaxed text-slate-600">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
