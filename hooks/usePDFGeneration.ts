import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { generateQuotePDF } from '@/components/pdf/generateQuotePDF';
import { useQuoteContext } from '@/context/QuoteContext';

export function usePDFGeneration() {
  const { session } = useQuoteContext();
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = useCallback(async () => {
    if (!session || !session.selectedPlan) {
      toast.error('Cannot generate PDF. Incomplete quote session.');
      return;
    }

    setIsGenerating(true);
    
    // Slight timeout allows React to show the loading spinner natively before synchronous JS blocks the thread
    setTimeout(() => {
      try {
        const doc = generateQuotePDF(session);
        doc.save(`InsureWise-Quote-${session.id}.pdf`);
        toast.success('Your quote PDF has been generated successfully!');
      } catch (err) {
        console.error('PDF Generation Error:', err);
        toast.error('An error occurred while generating the PDF. Please try again.');
      } finally {
        setIsGenerating(false);
      }
    }, 150);
  }, [session]);

  return { generatePDF, isGenerating };
}
