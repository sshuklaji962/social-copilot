'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, PlusCircle, Users } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import ProgressBar from '@/components/quote/ProgressBar';
import StepWrapper from '@/components/quote/StepWrapper';
import FamilyMemberCard from '@/components/quote/FamilyMemberCard';
import { useQuoteContext } from '@/context/QuoteContext';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { FamilyMember } from '@/types/quote';

const stepNames = ['Type', 'Details', 'Family', 'AI Rec.', 'Breakdown', 'Summary'];
const MAX_MEMBERS = 4;

export default function FamilyMembersPage() {
  const router = useRouter();
  const { session, setFamilyMembers, setCurrentStep } = useQuoteContext();

  // Local draft state
  const [members, setMembers] = useState<Partial<FamilyMember>[]>(session.familyMembers || []);
  const [memberErrors, setMemberErrors] = useState<Record<string, string>[]>([]);
  const [globalError, setGlobalError] = useState('');

  // Redirect if not Family insurance type
  useEffect(() => {
    if (!session.insuranceType) {
      router.replace('/quote');
      return;
    }
    if (session.insuranceType !== 'family') {
      router.replace('/quote/recommendation');
    }
  }, [session.insuranceType, router]);

  const handleAddMember = () => {
    if (members.length < MAX_MEMBERS) {
      setMembers([...members, {}]);
      setMemberErrors([...memberErrors, {}]);
      setGlobalError('');
    }
  };

  const handleRemoveMember = (index: number) => {
    const updated = members.filter((_, i) => i !== index);
    const updatedErrors = memberErrors.filter((_, i) => i !== index);
    setMembers(updated);
    setMemberErrors(updatedErrors);
    setGlobalError('');
  };

  const handleUpdateMember = (index: number, updates: Partial<FamilyMember>) => {
    const updated = [...members];
    updated[index] = { ...updated[index], ...updates };
    setMembers(updated);

    // Clear error for updated field
    const updatedErrors = [...memberErrors];
    if (updatedErrors[index]) {
      Object.keys(updates).forEach((key) => {
        delete updatedErrors[index][key];
      });
      setMemberErrors(updatedErrors);
    }
  };

  const validateMembers = (): boolean => {
    if (members.length === 0) {
      setGlobalError('Please add at least 1 family member to proceed.');
      return false;
    }

    let isValid = true;
    const errors: Record<string, string>[] = [];

    members.forEach((member, index) => {
      const errs: Record<string, string> = {};

      if (!member.relation) {
        errs.relation = 'Relation is required.';
        isValid = false;
      }
      if (member.age === undefined || member.age < 0 || member.age > 80) {
        errs.age = 'Age must be between 0 and 80.';
        isValid = false;
      }
      if (!member.gender) {
        errs.gender = 'Gender is required.';
        isValid = false;
      }
      if (!member.smokingStatus) {
        errs.smokingStatus = 'Smoking status is required.';
        isValid = false;
      }
      if (!member.preExistingConditions || member.preExistingConditions.length === 0) {
        errs.preExistingConditions = 'Please select conditions or "None".';
        isValid = false;
      }

      errors[index] = errs;
    });

    setMemberErrors(errors);

    if (!isValid) {
      setGlobalError('Please fix the errors in the family member profiles below.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return isValid;
  };

  const handleContinue = () => {
    setGlobalError('');
    if (validateMembers()) {
      setFamilyMembers(members as FamilyMember[]);
      setCurrentStep(4);
      router.push('/quote/recommendation');
    }
  };

  const handleBack = () => {
    setCurrentStep(2);
    router.push('/quote/details');
  };

  if (session.insuranceType !== 'family') return null;

  return (
    <>
      <Navbar />
      <ProgressBar currentStep={3} totalSteps={6} stepNames={stepNames} />
      
      <StepWrapper stepKey="step-3" direction="forward">
        <div className="mb-8">
          <h1
            className="text-2xl font-extrabold tracking-tight md:text-3xl"
            style={{ color: '#1F4E79' }}
          >
            Family Details
          </h1>
          <p className="mt-2 text-slate-500">
            Add members you wish to include in your Family Health Plan.
          </p>
        </div>

        {globalError && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription className="font-semibold">{globalError}</AlertDescription>
          </Alert>
        )}

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">
            {members.length} of {MAX_MEMBERS} members added
          </p>
          <Button
            onClick={handleAddMember}
            disabled={members.length >= MAX_MEMBERS}
            variant="outline"
            className="gap-2 border-[#2E75B6] text-[#1F4E79] hover:bg-[#E8F4FD] disabled:opacity-50"
          >
            <PlusCircle className="size-4" /> Add Member
          </Button>
        </div>

        {members.length === 0 ? (
          <div className="mb-8 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-16 text-center text-slate-400">
            <Users className="mb-4 size-12 opacity-40" />
            <p>No family members added yet.</p>
            <p className="text-sm">Click &quot;Add Member&quot; to include dependents.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {members.map((member, idx) => (
              <FamilyMemberCard
                // Using index as key because they don't have IDs yet and won't be reordered
                key={idx}
                index={idx}
                member={member as FamilyMember}
                onUpdate={(updates) => handleUpdateMember(idx, updates)}
                onRemove={() => handleRemoveMember(idx)}
                errors={memberErrors[idx]}
                totalMembers={members.length}
              />
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
          <Button
            variant="outline"
            size="lg"
            onClick={handleBack}
            className="gap-2 text-slate-600 hover:bg-slate-100"
          >
            <ChevronLeft className="size-4" /> Back
          </Button>
          
          <Button
            onClick={handleContinue}
            size="lg"
            className="gap-2 px-8 font-bold shadow-md transition-transform hover:scale-105 active:scale-[0.98]"
            style={{ backgroundColor: '#1F4E79' }}
          >
            Continue <ChevronRight className="size-4" />
          </Button>
        </div>
      </StepWrapper>
    </>
  );
}
