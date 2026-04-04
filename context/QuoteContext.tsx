'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  AIRecommendation,
  FamilyMember,
  InsuranceType,
  Plan,
  PolicyHolder,
  QuoteBreakdown,
  QuoteSession,
  StudentDetails,
} from '@/types/quote';
import { generateQuoteId } from '@/lib/utils';
import { loadSession, saveSession, clearSession } from '@/lib/storage';

// ── Context shape ──────────────────────────────────────────────

interface QuoteContextValue {
  session: QuoteSession;
  setInsuranceType: (type: InsuranceType) => void;
  setPolicyHolder: (holder: PolicyHolder) => void;
  setFamilyMembers: (members: FamilyMember[]) => void;
  addFamilyMember: (member: FamilyMember) => void;
  removeFamilyMember: (id: string) => void;
  setStudentDetails: (details: StudentDetails) => void;
  setSelectedPlan: (plan: Plan) => void;
  setAIRecommendation: (rec: AIRecommendation) => void;
  setQuoteBreakdown: (breakdown: QuoteBreakdown) => void;
  setCurrentStep: (step: number) => void;
  resetSession: () => void;
}

// ── Default / initial session ──────────────────────────────────

function createEmptySession(): QuoteSession {
  return {
    id: '',
    createdAt: '',
    expiresAt: '',
    currentStep: 1,
    insuranceType: null,
    policyHolder: null,
    familyMembers: [],
    studentDetails: null,
    selectedPlan: null,
    aiRecommendation: null,
    quoteBreakdown: null,
  };
}

function createInitialSession(): QuoteSession {
  const now = new Date();
  const expires = new Date(now);
  expires.setDate(expires.getDate() + 30);

  return {
    ...createEmptySession(),
    id: generateQuoteId(),
    createdAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };
}

// ── Context ────────────────────────────────────────────────────

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

// ── Provider ───────────────────────────────────────────────────

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<QuoteSession>(createEmptySession);
  const isInitialized = useRef(false);

  // Restore session from localStorage or create new one on mount
  useEffect(() => {
    const saved = loadSession();
    setTimeout(() => {
      if (saved) {
        // Hydrate missing dates and ID for legacy or broken sessions
        let updated = { ...saved };
        if (!updated.id) { updated.id = generateQuoteId(); }
        if (!updated.createdAt) { updated.createdAt = new Date().toISOString(); }
        if (!updated.expiresAt) {
          const exp = new Date();
          exp.setDate(exp.getDate() + 30);
          updated.expiresAt = exp.toISOString();
        }
        setSession(updated);
      } else {
        setSession(createInitialSession());
      }
      isInitialized.current = true;
    }, 0);
  }, []);

  // Auto-save to localStorage on every state change (after init)
  useEffect(() => {
    if (isInitialized.current) {
      saveSession(session);
    }
  }, [session]);

  const setInsuranceType = useCallback((type: InsuranceType) => {
    setSession((prev) => ({ ...prev, insuranceType: type }));
  }, []);

  const setPolicyHolder = useCallback((holder: PolicyHolder) => {
    setSession((prev) => ({ ...prev, policyHolder: holder }));
  }, []);

  const addFamilyMember = useCallback((member: FamilyMember) => {
    setSession((prev) => ({
      ...prev,
      familyMembers: [...prev.familyMembers, member],
    }));
  }, []);

  const removeFamilyMember = useCallback((id: string) => {
    setSession((prev) => ({
      ...prev,
      familyMembers: prev.familyMembers.filter((m) => m.id !== id),
    }));
  }, []);

  const setFamilyMembers = useCallback((members: FamilyMember[]) => {
    setSession((prev) => ({ ...prev, familyMembers: members }));
  }, []);

  const setStudentDetails = useCallback((details: StudentDetails) => {
    setSession((prev) => ({ ...prev, studentDetails: details }));
  }, []);

  const setSelectedPlan = useCallback((plan: Plan) => {
    setSession((prev) => ({ ...prev, selectedPlan: plan }));
  }, []);

  const setAIRecommendation = useCallback((rec: AIRecommendation) => {
    setSession((prev) => ({ ...prev, aiRecommendation: rec }));
  }, []);

  const setQuoteBreakdown = useCallback((breakdown: QuoteBreakdown) => {
    setSession((prev) => ({ ...prev, quoteBreakdown: breakdown }));
  }, []);

  const setCurrentStep = useCallback((step: number) => {
    setSession((prev) => ({ ...prev, currentStep: step }));
  }, []);

  const resetSession = useCallback(() => {
    clearSession();
    setSession(createInitialSession());
  }, []);

  return (
    <QuoteContext.Provider
      value={{
        session,
        setInsuranceType,
        setPolicyHolder,
        setFamilyMembers,
        addFamilyMember,
        removeFamilyMember,
        setStudentDetails,
        setSelectedPlan,
        setAIRecommendation,
        setQuoteBreakdown,
        setCurrentStep,
        resetSession,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────

export function useQuoteContext(): QuoteContextValue {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuoteContext must be used within a QuoteProvider');
  }
  return ctx;
}
