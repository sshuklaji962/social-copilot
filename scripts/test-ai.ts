import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function testGemini() {
  const apiKey = process.env.GEMINI_API_KEY;
  console.log('Testing API Key:', apiKey ? (apiKey.substring(0, 8) + '...') : 'MISSING');

  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY is not defined in .env.local');
    return;
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    console.log('Sending test prompt...');
    const result = await model.generateContent('Say "API Connection Successful"');
    const response = await result.response;
    const text = response.text();
    
    console.log('Response:', text);
    console.log('SUCCESS: Your API key is working correctly.');
  } catch (error: any) {
    console.error('FAILURE: Gemini API Error');
    console.error('Status:', error.status);
    console.error('Message:', error.message);
    if (error.message?.includes('API_KEY_INVALID')) {
      console.error('Diagnosis: The API key provided is invalid.');
    } else if (error.message?.includes('location not supported')) {
      console.error('Diagnosis: Your current region might not be supported by Gemini API.');
    }
  }
}

testGemini();
