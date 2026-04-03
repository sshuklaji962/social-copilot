'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Info, ServerCrash } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import ProgressBar from '@/components/quote/ProgressBar';
import StepWrapper from '@/components/quote/StepWrapper';
import { useQuoteContext } from '@/context/QuoteContext';
import { useAIRecommendation } from '@/hooks/useAIRecommendation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

import AIRecommendationCard from '@/components/quote/AIRecommendationCard';
import RiskFactorCard from '@/components/quote/RiskFactorCard';
import CoverageGapsPanel from '@/components/quote/CoverageGapsPanel';
import PlanComparisonTable from '@/components/quote/PlanComparisonTable';

const stepNames = ['Type', 'Details', 'Family', 'AI Rec.', 'Breakdown', 'Summary'];
const loadingMessages = [
  'Analyzing your health profile...',
  'Evaluating risk factors...',
  'Comparing coverage options...',
  'Generating your personalized recommendation...',
];

export default function RecommendationPage() {
  const router = useRouter();
  const { session, setCurrentStep } = useQuoteContext();
  const { recommendation, isLoading, error, isFallback, fetchRecommendation } = useAIRecommendation();
  
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  useEffect(() => {
    // Only fetch if we don't have a valid recommendation or if we want to force re-fetch
    if (!session.insuranceType) {
      router.replace('/quote');
      return;
    }
    
    // We fetch immediately on mount
    fetchRecommendation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cycle loading messages
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleBack = () => {
    if (session.insuranceType === 'family') {
      setCurrentStep(3);
      router.push('/quote/family');
    } else {
      setCurrentStep(2);
      router.push('/quote/details');
    }
  };

  // If we have a hard error and no recommendation
  if (error && !recommendation) {
    return (
      <>
        <Navbar />
        <ProgressBar currentStep={4} totalSteps={6} stepNames={stepNames} />
        <StepWrapper stepKey="step-4-error" direction="forward">
          <div className="flex min-h-[40vh] py-12 flex-col items-center justify-center text-center">
            <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-rose-100">
              <ServerCrash className="size-10 text-rose-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Analysis Failed</h2>
            <p className="mt-2 text-slate-600">{error}</p>
            <div className="mt-8 flex gap-4">
              <Button variant="outline" onClick={handleBack}>Go Back</Button>
              <Button onClick={() => fetchRecommendation()}>Try Again</Button>
            </div>
          </div>
        </StepWrapper>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <ProgressBar currentStep={4} totalSteps={6} stepNames={stepNames} />
      
      <StepWrapper stepKey="step-4" direction="forward">
        {isLoading ? (
          <div className="py-12 space-y-8 animate-in fade-in duration-500">
            <div className="text-center mb-12">
              <div className="relative mx-auto mb-6 flex size-24 items-center justify-center">
                <div className="absolute inset-0 animate-ping rounded-full bg-[#2E75B6] opacity-20"></div>
                <div className="absolute inset-2 animate-pulse rounded-full bg-[#1F4E79] opacity-80"></div>
                <SparklesIcon className="relative z-10 size-8 text-white animate-pulse" />
              </div>
              <h2 className="text-xl font-bold text-[#1F4E79] animate-pulse">
                {loadingMessages[loadingMsgIdx]}
              </h2>
            </div>
            
            <Skeleton className="h-[200px] w-full rounded-2xl" />
            <div className="grid gap-6 md:grid-cols-2">
              <Skeleton className="h-[150px] w-full rounded-xl" />
              <Skeleton className="h-[150px] w-full rounded-xl" />
            </div>
            <Skeleton className="h-[400px] w-full rounded-2xl" />
          </div>
        ) : recommendation ? (
          <div className="space-y-8 pb-12 animate-in slide-in-from-bottom-4 duration-500">
            
            {isFallback && (
              <Alert className="border-amber-200 bg-amber-50">
                <Info className="size-4 text-amber-600" />
                <AlertTitle className="font-bold text-amber-800">AI Analysis Temporarily Unavailable</AlertTitle>
                <AlertDescription className="text-amber-700">
                  We are showing standard underwriting recommendations while our AI systems are busy.
                </AlertDescription>
              </Alert>
            )}

            <div className="text-center md:text-left">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#1F4E79] md:text-4xl">
                Your Personalized Recommendation
              </h1>
              <p className="mt-3 text-lg text-slate-500">
                Generated securely based on your specific profile.
              </p>
            </div>

            <AIRecommendationCard recommendation={recommendation} />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h3 className="mb-4 text-xl font-bold text-[#1F4E79]">Why This Plan?</h3>
              <div className="prose text-slate-600 max-w-none">
                {recommendation.reasoning.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-4 last:mb-0 leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </div>

            {recommendation.riskFactors && recommendation.riskFactors.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-[#1F4E79]">Identified Risk Factors</h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {recommendation.riskFactors.map((factor, idx) => (
                    <RiskFactorCard key={idx} factor={factor} />
                  ))}
                </div>
              </div>
            )}

            <CoverageGapsPanel 
              coverageGaps={recommendation.coverageGaps || []} 
              suggestions={recommendation.suggestions || []} 
            />

            {recommendation.addOns && recommendation.addOns.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-[#1F4E79]">Suggested Add-Ons</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {recommendation.addOns.map((addon, idx) => (
                    <div key={idx} className="flex flex-col justify-between rounded-xl border border-blue-100 bg-blue-50/50 p-5">
                      <div>
                        <h4 className="font-bold text-blue-900">{addon.name}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-blue-700/80">{addon.description}</p>
                      </div>
                      <div className="mt-4 font-semibold text-blue-800">
                        + {Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(addon.estimatedCost)} / yr
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-8">
              <PlanComparisonTable recommendedPlan={recommendation.recommendedPlan} />
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-8">
              <Button
                variant="outline"
                size="lg"
                onClick={handleBack}
                className="gap-2 text-slate-600 hover:bg-slate-100"
              >
                <ChevronLeft className="size-4" /> Recalculate
              </Button>
            </div>
          </div>
        ) : null}
      </StepWrapper>
    </>
  );
}

// Inline pure sparkler
function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M5.5 5.5l13 13" />
      <path d="M18.5 5.5l-13 13" />
    </svg>
  );
}
