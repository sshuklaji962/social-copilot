import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: missing key');
    return;
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    
    console.log('Fetching available models...');
    // The Gemini SDK doesn't expose listModels directly easily in the GenAI class, 
    // we use a lower level fetch/curl-like approach or just try common model names.
    
    const modelsToTry = [
      'gemini-1.5-flash',
      'gemini-1.5-flash-latest',
      'gemini-1.5-pro',
      'gemini-pro',
    ];

    for (const m of modelsToTry) {
        try {
            const model = genAI.getGenerativeModel({ model: m });
            const result = await model.generateContent('hi');
            console.log(`✅ Model ${m} is WORKING.`);
        } catch (e: any) {
            console.log(`❌ Model ${m} FAILED: ${e.message}`);
        }
    }
    
  } catch (error: any) {
    console.error('Core Error:', error.message);
  }
}

listModels();
