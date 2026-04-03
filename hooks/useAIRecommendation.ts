import { useState, useCallback } from 'react';
import { useQuoteContext } from '@/context/QuoteContext';
import type { AIRecommendation } from '@/types/quote';

export function useAIRecommendation() {
  const { session, setAIRecommendation } = useQuoteContext();
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState(false);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(
    session.aiRecommendation
  );

  const fetchRecommendation = useCallback(async () => {
    // If we've already generated a recommendation successfully for this exact session footprint, we could optimally cache it.
    // For now, always re-evaluate to ensure freshest context if they used "Back" buttons and edited info.
    setIsLoading(true);
    setError(null);
    setIsFallback(false);

    try {
      const response = await fetch('/api/recommend-coverage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(session),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch recommendation');
      }

      const rawData = await response.json();
      
      const data: AIRecommendation = rawData;
      
      setRecommendation(data);
      setAIRecommendation(data);
      
      if (data.fallback) {
        setIsFallback(true);
      }
    } catch (err) {
      console.error('Fetch AI error:', err);
      setError('An error occurred while generating your recommendation.');
    } finally {
      setIsLoading(false);
    }
  }, [session, setAIRecommendation]);

  return { recommendation, isLoading, error, isFallback, fetchRecommendation };
}
