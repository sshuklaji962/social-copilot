'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import ProgressBar from '@/components/quote/ProgressBar';
import StepWrapper from '@/components/quote/StepWrapper';
import { useQuoteContext } from '@/context/QuoteContext';
import { calculatePremium } from '@/lib/calculator';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { formatCurrency, cn } from '@/lib/utils';
import PremiumBreakdownTable from '@/components/quote/PremiumBreakdownTable';
import PremiumBreakdownChart from '@/components/quote/PremiumBreakdownChart';

const stepNames = ['Type', 'Details', 'Family', 'AI Rec.', 'Breakdown', 'Summary'];

export default function BreakdownPage() {
  const router = useRouter();
  const { session, setQuoteBreakdown, setCurrentStep } = useQuoteContext();
  const [paymentFrequency, setPaymentFrequency] = useState<'annual' | 'quarterly' | 'monthly'>('annual');

  useEffect(() => {
    if (!session.selectedPlan) {
      router.replace('/quote/recommendation');
      return;
    }

    try {
      const breakdown = calculatePremium(session);
      setQuoteBreakdown(breakdown);
    } catch (e) {
      console.error("Calculator error:", e);
    }
    // We only execute on mount securely
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBack = () => {
    setCurrentStep(4);
    router.push('/quote/recommendation');
  };

  const handleContinue = () => {
    setCurrentStep(6);
    router.push('/quote/summary');
  };

  const breakdown = session.quoteBreakdown;

  if (!breakdown || !session.selectedPlan) return null;

  return (
    <>
      <Navbar />
      <ProgressBar currentStep={5} totalSteps={6} stepNames={stepNames} />
      
      <StepWrapper stepKey="step-5" direction="forward">
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1F4E79] md:text-4xl">
            Premium Breakdown
          </h1>
          <p className="mt-2 text-lg text-slate-500">
            Total transparency on how we calculate your <strong className="text-[#2E75B6]">{session.selectedPlan.name}</strong> coverage.
          </p>
        </div>

        {/* Hero Price Tag */}
        <div className="mb-10 flex flex-col items-center justify-between rounded-3xl bg-gradient-to-br from-[#1F4E79] to-[#2E75B6] p-8 text-white shadow-xl md:flex-row md:p-10">
          <div className="mb-6 flex flex-col items-center text-center md:mb-0 md:items-start md:text-left">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-sm font-semibold text-blue-100 backdrop-blur-sm border border-white/20">
              <ShieldCheck className="size-4" /> Comprehensive Cover
            </div>
            <h2 className="text-sm font-medium text-blue-100 uppercase tracking-widest mt-2">{paymentFrequency} Premium</h2>
            <div className="mt-1 flex items-end gap-2">
              <span className="text-5xl font-extrabold tracking-tight md:text-6xl text-white">
                {paymentFrequency === 'monthly' ? formatCurrency(breakdown.monthlyPremium) :
                 paymentFrequency === 'quarterly' ? formatCurrency(breakdown.quarterlyPremium) :
                 formatCurrency(breakdown.totalAnnualPremium)}
              </span>
              <span className="mb-2 text-xl font-medium text-blue-200">
                /{paymentFrequency === 'annual' ? 'yr' : paymentFrequency === 'quarterly' ? 'qtr' : 'mo'}
              </span>
            </div>
          </div>

          <div className="w-full rounded-2xl bg-white/10 p-5 backdrop-blur-md md:max-w-xs border border-white/10">
            <Label className="mb-3 block text-sm font-semibold text-blue-50">Payment Frequency</Label>
            <RadioGroup
              value={paymentFrequency}
              onValueChange={(val) => setPaymentFrequency(val as any)}
              className="flex flex-col gap-3"
            >
              <Label
                htmlFor="pay-ann"
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 transition-colors",
                  paymentFrequency === 'annual' ? "bg-white text-[#1F4E79]" : "bg-white/5 text-blue-100 hover:bg-white/10"
                )}
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="annual" id="pay-ann" className={paymentFrequency === 'annual' ? "border-[#1F4E79] text-[#1F4E79]" : "border-blue-100/50"} />
                  <span className="font-semibold">Annually</span>
                </div>
                {paymentFrequency === 'annual' && <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">Save 5%</span>}
              </Label>
              
              <Label
                htmlFor="pay-qtr"
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 transition-colors",
                  paymentFrequency === 'quarterly' ? "bg-white text-[#1F4E79]" : "bg-white/5 text-blue-100 hover:bg-white/10"
                )}
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="quarterly" id="pay-qtr" className={paymentFrequency === 'quarterly' ? "border-[#1F4E79] text-[#1F4E79]" : "border-blue-100/50"} />
                  <span className="font-semibold">Quarterly</span>
                </div>
              </Label>

              <Label
                htmlFor="pay-mo"
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 transition-colors",
                  paymentFrequency === 'monthly' ? "bg-white text-[#1F4E79]" : "bg-white/5 text-blue-100 hover:bg-white/10"
                )}
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="monthly" id="pay-mo" className={paymentFrequency === 'monthly' ? "border-[#1F4E79] text-[#1F4E79]" : "border-blue-100/50"} />
                  <span className="font-semibold">Monthly</span>
                </div>
              </Label>
            </RadioGroup>
          </div>
        </div>

        {/* Breakdown Visualization & Tabulation */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <PremiumBreakdownChart breakdown={breakdown} />
          <PremiumBreakdownTable breakdown={breakdown} paymentFrequency={paymentFrequency} />
        </div>

        {/* Navigation */}
        <div className="mt-12 flex flex-col-reverse items-center gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:justify-between">
          <Button
            variant="outline"
            size="lg"
            onClick={handleBack}
            className="w-full gap-2 text-slate-600 hover:bg-slate-100 sm:w-auto"
          >
            <ChevronLeft className="size-4" /> Back to Quote
          </Button>
          
          <Button
            onClick={handleContinue}
            size="lg"
            className="w-full gap-2 px-10 font-bold shadow-md transition-transform hover:scale-105 active:scale-[0.98] sm:w-auto"
            style={{ backgroundColor: '#1F4E79' }}
          >
            Continue to Summary <ChevronRight className="size-4" />
          </Button>
        </div>
      </StepWrapper>
    </>
  );
}
