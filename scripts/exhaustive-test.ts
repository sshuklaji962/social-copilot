import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function exhaustiveTest() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return;

  const models = [
    'gemini-1.5-flash',
    'gemini-1.5-flash-latest',
    'gemini-1.5-pro',
    'gemini-1.0-pro',
    'gemini-pro',
  ];

  const genAI = new GoogleGenerativeAI(apiKey);
  
  for (const m of models) {
    try {
      console.log(`Trying model: ${m}...`);
      const model = genAI.getGenerativeModel({ model: m });
      const result = await model.generateContent('ping');
      console.log(`✅ ${m} WORKS!`);
      return;
    } catch (e: any) {
      console.log(`❌ ${m} FAILED: ${e.message}`);
    }
  }
}

exhaustiveTest();
