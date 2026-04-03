'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import ProgressBar from '@/components/quote/ProgressBar';
import StepWrapper from '@/components/quote/StepWrapper';
import PersonalDetailsForm from '@/components/quote/PersonalDetailsForm';
import StudentDetailsForm from '@/components/quote/StudentDetailsForm';
import { useQuoteContext } from '@/context/QuoteContext';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { PolicyHolder, StudentDetails } from '@/types/quote';

const stepNames = ['Type', 'Details', 'Family', 'AI Rec.', 'Breakdown', 'Summary'];

export default function PersonalDetailsPage() {
  const router = useRouter();
  const { session, setPolicyHolder, setStudentDetails, setCurrentStep } = useQuoteContext();

  // Local drafted state so we don't pollute global context until validated
  const [personalData, setPersonalData] = useState<Partial<PolicyHolder>>(session.policyHolder || {});
  const [studentData, setStudentData] = useState<Partial<StudentDetails>>(session.studentDetails || {});
  
  const [personalErrors, setPersonalErrors] = useState<Record<string, string>>({});
  const [studentErrors, setStudentErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState('');

  const isStudent = session.insuranceType === 'student';

  // Redirect to step 1 if no insurance type is selected
  useEffect(() => {
    if (!session.insuranceType) {
      router.replace('/quote');
    }
  }, [session.insuranceType, router]);

  const validatePersonalDetails = (): boolean => {
    const errors: Record<string, string> = {};
    let isValid = true;

    if (!personalData.name || personalData.name.trim().length < 2) {
      errors.name = 'Full name must be at least 2 characters.';
      isValid = false;
    }

    if (!personalData.age) {
      errors.age = 'Age is required.';
      isValid = false;
    } else {
      if (isStudent && (personalData.age < 16 || personalData.age > 25)) {
        errors.age = 'Student age must be between 16 and 25.';
        isValid = false;
      }
      if (!isStudent && (personalData.age < 18 || personalData.age > 65)) {
        errors.age = 'Age must be between 18 and 65.';
        isValid = false;
      }
    }

    if (!personalData.gender) {
      errors.gender = 'Gender is required.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!personalData.email || !emailRegex.test(personalData.email)) {
      errors.email = 'Valid email is required.';
      isValid = false;
    }

    if (!personalData.phone || personalData.phone.length !== 10) {
      errors.phone = 'Phone must be exactly 10 digits.';
      isValid = false;
    }

    if (!personalData.city || personalData.city.trim() === '') {
      errors.city = 'City is required.';
      isValid = false;
    }

    if (!personalData.state) {
      errors.state = 'State is required.';
      isValid = false;
    }

    if (!personalData.annualIncome) {
      errors.annualIncome = 'Annual income is required.';
      isValid = false;
    }

    if (!personalData.occupation) {
      errors.occupation = 'Occupation is required.';
      isValid = false;
    }

    if (!personalData.heightCm || personalData.heightCm <= 50 || personalData.heightCm >= 300) {
      errors.heightCm = 'Valid height (in cm) is required.';
      isValid = false;
    }

    if (!personalData.weightKg || personalData.weightKg <= 10 || personalData.weightKg >= 300) {
      errors.weightKg = 'Valid weight (in kg) is required.';
      isValid = false;
    }

    if (!personalData.smokingStatus) {
      errors.smokingStatus = 'Smoking status is required.';
      isValid = false;
    }

    if (!personalData.alcoholConsumption) {
      errors.alcoholConsumption = 'Alcohol consumption is required.';
      isValid = false;
    }

    if (!personalData.preExistingConditions || personalData.preExistingConditions.length === 0) {
      errors.preExistingConditions = 'Please select pre-existing conditions or "None".';
      isValid = false;
    }

    setPersonalErrors(errors);
    return isValid;
  };

  const validateStudentDetails = (): boolean => {
    if (!isStudent) return true;

    const errors: Record<string, string> = {};
    let isValid = true;

    if (!studentData.institutionName || studentData.institutionName.trim() === '') {
      errors.institutionName = 'Institution name is required.';
      isValid = false;
    }

    if (!studentData.institutionType) {
      errors.institutionType = 'Institution type is required.';
      isValid = false;
    }

    if (!studentData.studyType) {
      errors.studyType = 'Study type is required.';
      isValid = false;
    }

    if (studentData.studyType === 'international') {
      if (!studentData.countryOfStudy) {
        errors.countryOfStudy = 'Country of study is required for international students.';
        isValid = false;
      }
      if (!studentData.cityOfStudy || studentData.cityOfStudy.trim() === '') {
        errors.cityOfStudy = 'City of study is required.';
        isValid = false;
      }
    }

    if (!studentData.courseType) {
      errors.courseType = 'Course type is required.';
      isValid = false;
    }

    if (!studentData.courseDuration) {
      errors.courseDuration = 'Course duration is required.';
      isValid = false;
    }

    setStudentErrors(errors);
    return isValid;
  };

  const handleContinue = () => {
    setGlobalError('');
    const isPersonalValid = validatePersonalDetails();
    const isStudentValid = validateStudentDetails();

    if (!isPersonalValid || !isStudentValid) {
      setGlobalError('Please fix the errors in the form before continuing.');
      // Scroll to top to see error
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const heightM = (personalData.heightCm as number) / 100;
    const computedBmi = Math.round(((personalData.weightKg as number) / (heightM * heightM)) * 10) / 10;

    // Save to context
    setPolicyHolder({
      ...personalData,
      bmi: computedBmi,
    } as PolicyHolder);

    if (isStudent) {
      setStudentDetails({
        ...studentData,
        sportsActivities: !!studentData.sportsActivities,
        labActivities: !!studentData.labActivities,
      } as StudentDetails);
    }

    // Determine next route
    if (session.insuranceType === 'family') {
      setCurrentStep(3);
      router.push('/quote/family');
    } else {
      setCurrentStep(4);
      router.push('/quote/recommendation');
    }
  };

  const handleBack = () => {
    setCurrentStep(1);
    router.push('/quote');
  };

  if (!session.insuranceType) return null;

  return (
    <>
      <Navbar />
      <ProgressBar currentStep={2} totalSteps={6} stepNames={stepNames} />
      
      <StepWrapper stepKey="step-2" direction="forward">
        <div className="mb-8">
          <h1
            className="text-2xl font-extrabold tracking-tight md:text-3xl"
            style={{ color: '#1F4E79' }}
          >
            Personal Details
          </h1>
          <p className="mt-2 text-slate-500">
            Tell us about yourself to help AI recommend the perfect coverage.
          </p>
        </div>

        {globalError && (
          <Alert variant="destructive" className="mb-8">
            <AlertDescription className="font-semibold">{globalError}</AlertDescription>
          </Alert>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <PersonalDetailsForm
            data={personalData}
            onChange={(updates) => setPersonalData({ ...personalData, ...updates })}
            errors={personalErrors}
            isStudent={isStudent}
          />
        </div>

        {isStudent && (
          <StudentDetailsForm
            data={studentData}
            onChange={(updates) => setStudentData({ ...studentData, ...updates })}
            errors={studentErrors}
          />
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
