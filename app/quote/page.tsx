'use client';

import { useRouter } from 'next/navigation';
import { User, Users, GraduationCap } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import ProgressBar from '@/components/quote/ProgressBar';
import StepWrapper from '@/components/quote/StepWrapper';
import InsuranceTypeCard from '@/components/quote/InsuranceTypeCard';
import { useQuoteContext } from '@/context/QuoteContext';
import type { InsuranceType } from '@/types/quote';

const stepNames = ['Type', 'Details', 'Family', 'AI Rec.', 'Breakdown', 'Summary'];

export default function QuotePage() {
  const router = useRouter();
  const { session, setInsuranceType, setCurrentStep } = useQuoteContext();

  const handleSelectType = (type: InsuranceType) => {
    setInsuranceType(type);
    setCurrentStep(2);

    // Minor delay to show the selected state animation before routing
    setTimeout(() => {
      router.push('/quote/details');
    }, 400);
  };

  return (
    <>
      <Navbar />
      <ProgressBar
        currentStep={1}
        totalSteps={6}
        stepNames={stepNames}
      />
      <StepWrapper stepKey="step-1" direction="back">
        <div className="mb-12 text-center">
          <h1
            className="text-3xl font-extrabold tracking-tight md:text-4xl"
            style={{ color: '#1F4E79' }}
          >
            Choose Your Insurance Type
          </h1>
          <p className="mt-3 text-lg text-slate-500">
            Select the health plan category that best fits your situation
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          <InsuranceTypeCard
            type="individual"
            icon={<User className="size-10" strokeWidth={1.5} />}
            title="Individual"
            description="Coverage for yourself. Best for working professionals and self-employed individuals."
            selected={session.insuranceType === 'individual'}
            onSelect={() => handleSelectType('individual')}
          />

          <InsuranceTypeCard
            type="family"
            icon={<Users className="size-10" strokeWidth={1.5} />}
            title="Family"
            description="Cover your entire family under one plan. Add your spouse and up to 4 children."
            selected={session.insuranceType === 'family'}
            onSelect={() => handleSelectType('family')}
          />

          <InsuranceTypeCard
            type="student"
            icon={<GraduationCap className="size-10" strokeWidth={1.5} />}
            title="Student"
            description="Specialized coverage for students. Includes domestic and international study options."
            selected={session.insuranceType === 'student'}
            onSelect={() => handleSelectType('student')}
          />
        </div>
      </StepWrapper>
    </>
  );
}
