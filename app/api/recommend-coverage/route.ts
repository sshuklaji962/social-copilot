import { NextResponse } from 'next/server';
import { getGeminiModel } from '@/lib/gemini';
import { getFallbackRecommendation } from '@/lib/calculator';
import type { QuoteSession } from '@/types/quote';

// Use the Edge runtime for faster AI response streaming if we were streaming, but Node is fine for simple JSON blocks
// export const runtime = 'edge';

const SYSTEM_PROMPT = `
You are a senior health insurance underwriter and risk analysis AI for InsureWise.
Your task is to analyze a prospective customer's contextual data (demographics, financials, medical history) and recommend the best possible health insurance plan tier.

The available plans are:
1. Basic: 3L - 5L coverage. Entry-level, copays, restricted network. Best for low income / healthy young users / students.
2. Standard: 5L - 10L coverage. Middle ground, reasonable limits. Best for standard salaried individuals.
3. Premium: 10L - 20L coverage. Comprehensive, no copays, vast network, maternity cover. Best for families, high income earners.
4. Elite: 25L - 1Cr coverage. Global coverage, unlimited room rent, luxury. Best for very high net worth individuals, international students.

OUTPUT FORMAT:
You MUST respond strictly with a valid JSON object matching this exact typescript interface without any markdown formatting or comments (do not wrap in \`\`\`json).

interface AIRecommendation {
  recommendedPlan: "Basic" | "Standard" | "Premium" | "Elite";
  recommendedSumInsured: number;
  confidenceScore: number; // 50 to 99
  riskLevel: "low" | "medium" | "high" | "critical";
  reasoning: string; // 2-3 precise paragraphs explaining why this plan fits their specific lifestyle and risks. Be empathetic but professional.
  riskFactors: { factor: string; impact: "low" | "medium" | "high"; description: string }[];
  coverageGaps: string[]; // Specific things they might lack even with this plan
  suggestions: string[]; // Healthy lifestyle or financial planning tips
  addOns: { name: string; description: string; estimatedCost: number }[];
  fallback: false;
}
`;

export async function POST(req: Request) {
  try {
    const session: QuoteSession = await req.json();

    if (!session || !session.policyHolder) {
      return NextResponse.json({ error: 'Invalid session data provided' }, { status: 400 });
    }

    try {
      const model = getGeminiModel();
      
      const userPrompt = `
      Please analyze the following applicant profile and generate the recommendation JSON.
      
      Insurance Type: ${session.insuranceType}
      
      Applicant Details:
      - Age: ${session.policyHolder.age}
      - Gender: ${session.policyHolder.gender}
      - Income Bracket: ${session.policyHolder.annualIncome}
      - Occupation: ${session.policyHolder.occupation}
      - Location: ${session.policyHolder.city}, ${session.policyHolder.state}
      - BMI: ${session.policyHolder.bmi}
      - Smoking Status: ${session.policyHolder.smokingStatus}
      - Alcohol Consumption: ${session.policyHolder.alcoholConsumption}
      - Medical History: ${session.policyHolder.preExistingConditions.join(', ')}
      
      ${session.insuranceType === 'student' && session.studentDetails ? `
      Student Details:
      - Institution Type & Name: ${session.studentDetails.institutionType} - ${session.studentDetails.institutionName}
      - Study Type: ${session.studentDetails.studyType}
      - Location: ${session.studentDetails.cityOfStudy || 'N/A'}, ${session.studentDetails.countryOfStudy || 'N/A'}
      - Hazards: Lab Activities (${session.studentDetails.labActivities ? 'Yes' : 'No'}), Sports (${session.studentDetails.sportsActivities ? 'Yes' : 'No'})
      ` : ''}

      ${session.insuranceType === 'family' && session.familyMembers.length > 0 ? `
      Family Members Configured: ${session.familyMembers.length}
      ${session.familyMembers.map((fm, i) => `
        Member ${i + 1} (${fm.relation}): Age ${fm.age}, Gender ${fm.gender}, Smoker: ${fm.smokingStatus}, Conditions: ${fm.preExistingConditions.join(', ')}
      `).join('\n')}
      ` : ''}
      `;

      const result = await model.generateContent({
        contents: [
          { role: 'user', parts: [{ text: SYSTEM_PROMPT + '\n\n' + userPrompt }] }
        ]
      });

      const responseText = result.response.text();
      
      // Attempt to sanitize if the model hallucinates markdown block format
      const sanitizedText = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
      
      const recommendation = JSON.parse(sanitizedText);
      recommendation.fallback = false;

      return NextResponse.json(recommendation, { status: 200 });
      
    } catch (aiError) {
      const errorMessage = aiError instanceof Error ? aiError.message : String(aiError);
      console.error('Gemini API Error Detail:', errorMessage);
      
      // Fallback gracefully to the local rule-based system
      const fallbackRec = getFallbackRecommendation(session);
      return NextResponse.json(fallbackRec, { status: 200 });
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('API Route Core Error:', errorMessage);
    return NextResponse.json({ error: 'Internal server error while processing quotation.' }, { status: 500 });
  }
}
