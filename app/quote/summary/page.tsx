'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Download, RotateCcw, Share2, Mail, Loader2 } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import ProgressBar from '@/components/quote/ProgressBar';
import StepWrapper from '@/components/quote/StepWrapper';
import { useQuoteContext } from '@/context/QuoteContext';
import { Button } from '@/components/ui/button';
import QuoteSummaryCard from '@/components/quote/QuoteSummaryCard';
import { usePDFGeneration } from '@/hooks/usePDFGeneration';
import { formatCurrency } from '@/lib/utils';
import { format } from 'date-fns';

const stepNames = ['Type', 'Details', 'Family', 'AI Rec.', 'Breakdown', 'Summary'];

export default function SummaryPage() {
  const router = useRouter();
  const { session, resetSession } = useQuoteContext();
  const { generatePDF, isGenerating } = usePDFGeneration();

  useEffect(() => {
    if (!session.quoteBreakdown || !session.selectedPlan) {
      router.replace('/quote/breakdown');
    }
  }, [session, router]);

  const encodedSummary = useMemo(() => {
    if (!session.quoteBreakdown || !session.selectedPlan) return '';
    const plan = session.selectedPlan.name;
    const premium = formatCurrency(session.quoteBreakdown.totalAnnualPremium);
    const dateStr = session.expiresAt && !isNaN(new Date(session.expiresAt).getTime()) 
      ? format(new Date(session.expiresAt), 'MMM dd, yyyy') 
      : 'N/A';
    const text = `Hi! I just generated a health insurance quote on InsureWise.\n\nPlan: ${plan} Coverage\nPremium: ${premium} / year\nValid Until: ${dateStr}\n\nCheck out InsureWise to get your own AI-powered quote!`;
    return encodeURIComponent(text);
  }, [session]);

  const handleBack = () => {
    router.push('/quote/breakdown');
  };

  const handleStartOver = () => {
    resetSession();
    router.push('/quote');
  };

  if (!session.quoteBreakdown || !session.selectedPlan) return null;

  return (
    <>
      <Navbar />
      <ProgressBar currentStep={6} totalSteps={6} stepNames={stepNames} />
      
      <StepWrapper stepKey="step-6" direction="forward">
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1F4E79] md:text-4xl">
            Policy Summary
          </h1>
          <p className="mt-2 text-lg text-slate-500">
            Review your final details and download your official quote document.
          </p>
        </div>

        <QuoteSummaryCard session={session} />

        <div className="mt-12 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <h3 className="mb-2 text-xl font-bold text-slate-800">Your Quote is Ready</h3>
          <p className="mb-8 text-slate-500">
            Download your comprehensive 6-page PDF detailing your AI analysis, premium ledgers, and exact coverage terms.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              onClick={generatePDF}
              disabled={isGenerating}
              size="lg"
              className="w-full gap-2 px-8 font-bold shadow-md transition-transform hover:scale-105 active:scale-[0.98] sm:w-auto text-lg py-6"
              style={{ backgroundColor: '#1F4E79' }}
            >
              {isGenerating ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <Download className="size-5" />
              )}
              {isGenerating ? 'Generating...' : 'Download Quote PDF'}
            </Button>
            
            <div className="flex w-full gap-4 sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full flex-1 gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 sm:w-auto"
                onClick={() => window.open(`https://wa.me/?text=${encodedSummary}`, '_blank')}
              >
                <Share2 className="size-4" /> WhatsApp
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full flex-1 gap-2 border-blue-200 text-blue-700 hover:bg-blue-50 sm:w-auto"
                onClick={() => window.location.href = `mailto:?subject=InsureWise Quote&body=${encodedSummary}`}
              >
                <Mail className="size-4" /> Email
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <Button
            variant="ghost"
            onClick={handleStartOver}
            className="gap-2 text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-semibold"
          >
            <RotateCcw className="size-4" /> Start New Quote
          </Button>
          
          <Button
            variant="outline"
            onClick={handleBack}
            className="gap-2 text-slate-600 hover:bg-slate-100"
          >
            <ChevronLeft className="size-4" /> Modify Coverage
          </Button>
        </div>
      </StepWrapper>
    </>
  );
}
