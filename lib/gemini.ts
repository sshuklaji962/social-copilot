import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Returns the configured Gemini model strictly for server-side JSON generation
 */
export function getGeminiModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey || apiKey === 'your_key_here') {
    throw new Error('GEMINI_API_KEY is not configured or still using placeholder.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  
  return genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    generationConfig: {
      temperature: 0.2, // Low temperature for consistent JSON
      responseMimeType: 'application/json',
    },
  });
}
