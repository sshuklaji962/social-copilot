import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the API client singleton
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn('GEMINI_API_KEY is not defined in the environment.');
}

export const genAI = new GoogleGenerativeAI(apiKey || 'uninitialized_key');

/**
 * Returns the configured Gemini model strictly for server-side JSON generation
 */
export function getGeminiModel() {
  return genAI.getGenerativeModel({
    model: 'gemini-1.5-flash',
    generationConfig: {
      temperature: 0.2, // Low temperature for consistent JSON
      responseMimeType: 'application/json',
    },
  });
}
