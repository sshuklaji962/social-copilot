'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface InsuranceTypeCardProps {
  type: string;
  icon: ReactNode;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

export default function InsuranceTypeCard({
  type,
  icon,
  title,
  description,
  selected,
  onSelect,
}: InsuranceTypeCardProps) {
  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className={cn(
        'group flex cursor-pointer flex-col items-center justify-between rounded-2xl border-2 p-8 text-center transition-all duration-200 ease-in-out',
        selected
          ? 'border-[#1F4E79] bg-[#E8F4FD]'
          : 'border-slate-200 bg-white hover:border-[#2E75B6] hover:bg-slate-50'
      )}
    >
      <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-slate-100/80 text-[#1F4E79] group-hover:bg-[#E8F4FD]">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="mb-3 text-xl font-bold text-[#1F4E79]">{title}</h3>
        <p className="mb-8 text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      </div>

      <div className="w-full">
        {selected ? (
          <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F4E79] py-3 text-sm font-bold text-white shadow-md">
            <Check className="size-5" />
            Selected
          </div>
        ) : (
          <div className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-transparent bg-slate-100 py-3 text-sm font-bold text-slate-600 transition-colors group-hover:bg-slate-200">
            Select {title}
          </div>
        )}
      </div>
    </div>
  );
}
