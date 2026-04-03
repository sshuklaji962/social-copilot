import type {
  QuoteSession,
  AIRecommendation,
  RiskLevel,
  RiskFactor,
  RecommendedAddOn,
  PlanName,
  Discount,
  LoadingFactor,
  QuoteBreakdown,
} from '@/types/quote';
import { plans } from '@/lib/planData';

/**
 * Provides a highly reliable fallback recommendation if the Gemini API fails,
 * is disconnected, or encounters an unexpected structured JSON schema error.
 */
export function getFallbackRecommendation(session: QuoteSession): AIRecommendation {
  let recommendedPlan: PlanName = 'Standard';
  let recommendedSumInsured = 500000;
  let riskLevel: RiskLevel = 'low';
  let reasoning =
    'Based on standard underwriting protocols, we recommend this reliable coverage tier to balance affordability with comprehensive medical protection.';
  const riskFactors: RiskFactor[] = [];
  const addOns: RecommendedAddOn[] = [];
  const coverageGaps: string[] = [];
  const suggestions: string[] = ['Consider maintaining a healthy BMI', 'Keep up with annual health checkups'];

  // Base Logic: Plan selection
  if (session.insuranceType === 'student') {
    recommendedPlan = 'Basic';
    recommendedSumInsured = 300000;
    reasoning = 'For students, our Basic tier provides essential coverage focused on accidents and standard illnesses without paying for excessive features.';
  } else if (session.insuranceType === 'family') {
    recommendedPlan = 'Premium';
    recommendedSumInsured = 1000000;
    reasoning = 'For families, extended coverage limits and robust network hospital access are critical to guard against grouped illnesses or unexpected emergencies.';
    if (session.familyMembers.length > 2) {
      recommendedPlan = 'Elite';
      recommendedSumInsured = 2500000;
    }
  } else {
    // Individual
    if (session.policyHolder?.annualIncome === 'above-50' || session.policyHolder?.annualIncome === '20-50') {
      recommendedPlan = 'Premium';
      recommendedSumInsured = 1000000;
    }
  }

  // Base Logic: Risk assessment (Policy holder)
  let riskScore = 0;
  if (session.policyHolder) {
    const { bmi, smokingStatus, preExistingConditions, age } = session.policyHolder;

    if (age > 50) {
      riskScore += 2;
      riskFactors.push({
        factor: 'Age Bracket',
        impact: 'medium',
        description: 'Age above 50 slightly increases standard physiological risks.',
      });
      coverageGaps.push('Elderly care specific covers might be underrepresented in base tiers.');
    }

    if (bmi > 30) {
      riskScore += 2;
      riskFactors.push({
        factor: 'High BMI',
        impact: 'high',
        description: 'BMI over 30 correlates directly with cardiovascular conditions.',
      });
    }

    if (smokingStatus === 'regular') {
      riskScore += 3;
      riskFactors.push({
        factor: 'Regular Smoking',
        impact: 'high',
        description: 'Significant elevated risk for respiratory and systemic conditions.',
      });
      addOns.push({
        name: 'Critical Illness Booster',
        description: 'Direct offset for elevated lifestyle risk profiles.',
        estimatedCost: 2500,
      });
    }

    if (preExistingConditions && preExistingConditions.length > 0 && !preExistingConditions.includes('none')) {
      riskScore += preExistingConditions.length * 2;
      riskFactors.push({
        factor: 'Pre-existing Medical History',
        impact: 'high',
        description: 'Existing documented conditions require specialized waiting period consideration.',
      });
      suggestions.push('Keep detailed continuity records for waiting period waiving.');
    }
  }

  // Calculate Risk Level threshold
  if (riskScore >= 6) {
    riskLevel = 'critical';
  } else if (riskScore >= 4) {
    riskLevel = 'high';
  } else if (riskScore >= 2) {
    riskLevel = 'medium';
  }

  return {
    recommendedPlan,
    recommendedSumInsured,
    confidenceScore: 100, // It's rule-based, inherently fully confident within its limited intelligence bounds
    riskLevel,
    reasoning,
    riskFactors,
    coverageGaps,
    suggestions,
    addOns,
    fallback: true, // Indicates to the UI this wasn't AI-generated
  };
}

/**
 * Calculates raw premium numbers, applying loadings, discounts, and GST.
 * Evaluates age, BMI, smoking, conditions, family sizes, and student subsets.
 */
export function calculatePremium(session: QuoteSession): QuoteBreakdown {
  const planName = session.selectedPlan?.name || session.aiRecommendation?.recommendedPlan;
  if (!planName) throw new Error('No plan selected');

  const plan = plans.find((p) => p.name === planName);
  if (!plan) throw new Error('Invalid plan reference');

  const basePremium = plan.basePremium;
  const loadings: LoadingFactor[] = [];
  const discounts: Discount[] = [];

  let totalLoadings = 0;
  let totalDiscounts = 0;

  const holder = session.policyHolder;

  if (holder) {
    // 1. Age Loading
    if (holder.age >= 60) {
      loadings.push({ name: 'Senior Citizen Age Loading', percentage: 25, amount: Math.round(basePremium * 0.25) });
    } else if (holder.age >= 45) {
      loadings.push({ name: 'Age-based Loading (45-59)', percentage: 15, amount: Math.round(basePremium * 0.15) });
    } else if (holder.age >= 30) {
      loadings.push({ name: 'Standard Age Loading', percentage: 5, amount: Math.round(basePremium * 0.05) });
    }

    // 2. BMI Loading
    if (holder.bmi > 35) {
      loadings.push({ name: 'Critical BMI Loading', percentage: 20, amount: Math.round(basePremium * 0.20) });
    } else if (holder.bmi > 30) {
      loadings.push({ name: 'High BMI Loading', percentage: 10, amount: Math.round(basePremium * 0.10) });
    }

    // 3. Smoking/Alcohol Loading
    if (holder.smokingStatus === 'regular') {
      loadings.push({ name: 'Regular Smoker Loading', percentage: 15, amount: Math.round(basePremium * 0.15) });
    } else if (holder.smokingStatus === 'occasional') {
      loadings.push({ name: 'Occasional Smoker Loading', percentage: 5, amount: Math.round(basePremium * 0.05) });
    }

    if (holder.alcoholConsumption === 'regular') {
      loadings.push({ name: 'Regular Alcohol Loading', percentage: 10, amount: Math.round(basePremium * 0.10) });
    }

    // 4. Pre-existing Conditions Loading (capped at 45%)
    const conditions = (holder.preExistingConditions || []).filter((c) => c !== 'none');
    if (conditions.length > 0) {
      const conditionPercentage = Math.min(conditions.length * 10, 45); // Max 45%
      loadings.push({
        name: `Pre-existing Conditions (${conditions.length})`,
        percentage: conditionPercentage,
        amount: Math.round(basePremium * (conditionPercentage / 100)),
      });
    } else {
      // Clean health discount
      discounts.push({ name: 'Clean Medical Record', percentage: 10, amount: Math.round(basePremium * 0.10) });
    }

    // Lifestyle Discount
    if (holder.smokingStatus === 'non-smoker' && holder.alcoholConsumption === 'none') {
      discounts.push({ name: 'Healthy Lifestyle Discount', percentage: 5, amount: Math.round(basePremium * 0.05) });
    }

    // Low income subsidy
    if (holder.annualIncome === 'below-3') {
      discounts.push({ name: 'Low Income Subsidy', percentage: 15, amount: Math.round(basePremium * 0.15) });
    }
  }

  // 5. Family / Student Loadings & Discounts
  if (session.insuranceType === 'family') {
    if (session.familyMembers.length > 2) {
      loadings.push({ name: 'Large Family Coverage', percentage: 10, amount: Math.round(basePremium * 0.10) });
    }
    // Family bundle discount
    discounts.push({ name: 'Family Bundle Discount', percentage: 15, amount: Math.round(basePremium * 0.15) });
  }

  if (session.insuranceType === 'student' && session.studentDetails) {
    if (session.studentDetails.studyType === 'international') {
      loadings.push({ name: 'International Liability Cover', percentage: 25, amount: Math.round(basePremium * 0.25) });
    } else {
      discounts.push({ name: 'Student Rebate', percentage: 20, amount: Math.round(basePremium * 0.20) });
    }

    if (session.studentDetails.sportsActivities) {
      loadings.push({ name: 'Athletic Sports Risk', percentage: 8, amount: Math.round(basePremium * 0.08) });
    }
    if (session.studentDetails.labActivities) {
      loadings.push({ name: 'Laboratory Hazards', percentage: 5, amount: Math.round(basePremium * 0.05) });
    }
  }

  // Mandatory Platform Discounts
  discounts.push({ name: 'Online Checkout Discount', percentage: 5, amount: Math.round(basePremium * 0.05) });

  // Sum Math
  loadings.forEach((ld) => { totalLoadings += ld.amount; });
  discounts.forEach((ds) => { totalDiscounts += ds.amount; });

  const subtotalBeforeDiscount = basePremium + totalLoadings;
  const subtotalAfterDiscount = subtotalBeforeDiscount - totalDiscounts;

  // 18% GST (standard Indian tax)
  const gstPercentage = 18;
  const gstAmount = Math.round(subtotalAfterDiscount * (gstPercentage / 100));

  const totalAnnualPremium = subtotalAfterDiscount + gstAmount;

  return {
    basePremium,
    loadings,
    totalLoadings,
    subtotalBeforeDiscount,
    discounts,
    totalDiscounts,
    subtotalAfterDiscount,
    gstPercentage,
    gstAmount,
    totalAnnualPremium,
    quarterlyPremium: Math.round((totalAnnualPremium / 4) * 1.02), // 2% surcharge
    monthlyPremium: Math.round((totalAnnualPremium / 12) * 1.05), // 5% surcharge
  };
}
