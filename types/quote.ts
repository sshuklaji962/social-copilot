// ── Insurance Type ──────────────────────────────────────────────
export type InsuranceType = 'individual' | 'family' | 'student';

// ── Gender ─────────────────────────────────────────────────────
export type Gender = 'male' | 'female' | 'other';

// ── Smoking Status ─────────────────────────────────────────────
export type SmokingStatus = 'non-smoker' | 'occasional' | 'regular';

// ── Alcohol Consumption ────────────────────────────────────────
export type AlcoholConsumption = 'none' | 'occasional' | 'regular';

// ── Income Range ───────────────────────────────────────────────
export type IncomeRange =
  | 'below-3'
  | '3-5'
  | '5-10'
  | '10-20'
  | '20-50'
  | 'above-50';

// ── Pre-existing Conditions ────────────────────────────────────
export type PreExistingCondition =
  | 'diabetes'
  | 'hypertension'
  | 'heart-disease'
  | 'asthma'
  | 'thyroid'
  | 'cancer-history'
  | 'kidney-disease'
  | 'orthopaedic-issues'
  | 'mental-health'
  | 'none';

// ── Relation (for family members) ──────────────────────────────
export type FamilyRelation = 'spouse' | 'son' | 'daughter';

// ── Risk Level ─────────────────────────────────────────────────
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

// ── Impact Level ───────────────────────────────────────────────
export type ImpactLevel = 'low' | 'medium' | 'high';

// ── Plan Name ──────────────────────────────────────────────────
export type PlanName = 'Basic' | 'Standard' | 'Premium' | 'Elite';

// ── Payment Frequency ──────────────────────────────────────────
export type PaymentFrequency = 'annual' | 'quarterly' | 'monthly';

// ── Study Type (Student) ───────────────────────────────────────
export type StudyType = 'domestic' | 'international';

// ── Institution Type ───────────────────────────────────────────
export type InstitutionType = 'university' | 'college' | 'school' | 'other';

// ── Course Type ────────────────────────────────────────────────
export type CourseType =
  | 'undergraduate'
  | 'postgraduate'
  | 'diploma'
  | 'doctorate'
  | 'other';

// ────────────────────────────────────────────────────────────────
// DATA MODELS
// ────────────────────────────────────────────────────────────────

export interface PolicyHolder {
  name: string;
  age: number;
  gender: Gender;
  email: string;
  phone: string;
  city: string;
  state: string;
  annualIncome: IncomeRange;
  occupation: string;
  heightCm: number;
  weightKg: number;
  bmi: number;
  smokingStatus: SmokingStatus;
  alcoholConsumption: AlcoholConsumption;
  preExistingConditions: PreExistingCondition[];
}

export interface FamilyMember {
  id: string;
  relation: FamilyRelation;
  age: number;
  gender: Gender;
  preExistingConditions: PreExistingCondition[];
  smokingStatus: SmokingStatus;
}

export interface StudentDetails {
  institutionName: string;
  institutionType: InstitutionType;
  studyType: StudyType;
  countryOfStudy: string;
  cityOfStudy: string;
  courseType: CourseType;
  courseDuration: number; // in years
  sportsActivities: boolean;
  labActivities: boolean;
}

// ── Plan & Features ────────────────────────────────────────────

export interface PlanFeature {
  name: string;
  included: boolean;
  description: string;
}

export interface Plan {
  name: PlanName;
  sumInsured: number;
  basePremium: number;
  features: PlanFeature[];
  exclusions: string[];
  waitingPeriods: string[];
  networkHospitals: number;
  cashlessLimit: string;
  roomRentLimit: string;
  copayPercentage: number;
}

// ── AI Recommendation ──────────────────────────────────────────

export interface RiskFactor {
  factor: string;
  impact: ImpactLevel;
  description: string;
}

export interface RecommendedAddOn {
  name: string;
  description: string;
  estimatedCost: number;
}

export interface AIRecommendation {
  recommendedPlan: PlanName;
  recommendedSumInsured: number;
  confidenceScore: number; // 50–99
  riskLevel: RiskLevel;
  reasoning: string;
  riskFactors: RiskFactor[];
  coverageGaps: string[];
  suggestions: string[];
  addOns: RecommendedAddOn[];
  fallback: boolean;
}

// ── Quote Breakdown ────────────────────────────────────────────

export interface Discount {
  name: string;
  percentage: number;
  amount: number;
}

export interface LoadingFactor {
  name: string;
  percentage: number;
  amount: number;
}

export interface QuoteBreakdown {
  basePremium: number;
  loadings: LoadingFactor[];
  totalLoadings: number;
  subtotalBeforeDiscount: number;
  discounts: Discount[];
  totalDiscounts: number;
  subtotalAfterDiscount: number;
  gstPercentage: number;
  gstAmount: number;
  totalAnnualPremium: number;
  quarterlyPremium: number;
  monthlyPremium: number;
}

// ── Quote Session (Top-level state) ────────────────────────────

export interface QuoteSession {
  id: string; // QT-XXXX-XXXX format
  createdAt: string;
  expiresAt: string;
  currentStep: number;
  insuranceType: InsuranceType | null;
  policyHolder: PolicyHolder | null;
  familyMembers: FamilyMember[];
  studentDetails: StudentDetails | null;
  selectedPlan: Plan | null;
  aiRecommendation: AIRecommendation | null;
  quoteBreakdown: QuoteBreakdown | null;
}
