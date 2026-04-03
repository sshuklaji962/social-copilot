'use client';

import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  stepNames: string[];
}

const stepRoutes: Record<number, string> = {
  1: '/quote',
  2: '/quote/details',
  3: '/quote/family',
  4: '/quote/recommendation',
  5: '/quote/breakdown',
  6: '/quote/summary',
};

export default function ProgressBar({
  currentStep,
  totalSteps,
  stepNames,
}: ProgressBarProps) {
  const router = useRouter();
  const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;

  const handleStepClick = (step: number) => {
    // Only allow navigating back to completed steps
    if (step < currentStep) {
      router.push(stepRoutes[step]);
    }
  };

  return (
    <div
      id="progress-bar"
      className="border-b border-slate-200 bg-white px-6 py-4 md:px-10"
    >
      <div className="mx-auto max-w-4xl">
        {/* Step label */}
        <p className="mb-2 text-xs font-medium text-slate-500">
          Step {currentStep} of {totalSteps} —{' '}
          <span className="font-semibold text-slate-700">
            {stepNames[currentStep - 1]}
          </span>
        </p>

        {/* Progress track */}
        <Progress value={progressPercent} className="mb-3">
          {/* children rendered inside Progress */}
        </Progress>

        {/* Step pills */}
        <div className="flex flex-wrap gap-2">
          {stepNames.map((name, idx) => {
            const step = idx + 1;
            const isCompleted = step < currentStep;
            const isActive = step === currentStep;
            const isFuture = step > currentStep;

            return (
              <button
                key={step}
                id={`step-pill-${step}`}
                onClick={() => handleStepClick(step)}
                disabled={isFuture}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                  isCompleted &&
                    'cursor-pointer bg-emerald-500 text-white hover:bg-emerald-600',
                  isActive && 'text-white',
                  isFuture &&
                    'cursor-default bg-slate-100 text-slate-400'
                )}
                style={
                  isActive
                    ? { backgroundColor: '#1F4E79' }
                    : undefined
                }
              >
                {isCompleted && <Check className="size-3" />}
                {step}. {name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
