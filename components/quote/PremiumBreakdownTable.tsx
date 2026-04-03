'use client';

import { formatCurrency, cn } from '@/lib/utils';
import type { QuoteBreakdown } from '@/types/quote';

interface PremiumBreakdownTableProps {
  breakdown: QuoteBreakdown;
  paymentFrequency: 'annual' | 'quarterly' | 'monthly';
}

export default function PremiumBreakdownTable({ breakdown, paymentFrequency }: PremiumBreakdownTableProps) {
  // We'll show the base Annual breakdown first, then note the frequency at the bottom.
  // Alternatively, mathematically partition everything if not annual, but typically
  // breakdowns show Annual math -> GST -> then offer the installments on the total.

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="p-6 md:p-8">
        <h3 className="mb-6 font-extrabold text-[#1F4E79] md:text-xl">Premium Itemization</h3>
        
        <div className="space-y-4 text-sm md:text-base">
          {/* Base */}
          <div className="flex justify-between font-semibold text-slate-700">
            <span>Base Annual Premium</span>
            <span>{formatCurrency(breakdown.basePremium)}</span>
          </div>

          {/* Loadings */}
          {breakdown.loadings.length > 0 && (
            <div className="border-t border-slate-100 pt-4">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">Risk Loadings (+)</span>
              {breakdown.loadings.map((loading, idx) => (
                <div key={idx} className="flex justify-between mb-2 last:mb-0 text-slate-600">
                  <span>{loading.name} <span className="text-xs ml-1 opacity-70">({loading.percentage}%)</span></span>
                  <span>{formatCurrency(loading.amount)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between border-t border-slate-100 pt-4 font-bold text-slate-700">
            <span>Subtotal (Before Discounts)</span>
            <span>{formatCurrency(breakdown.subtotalBeforeDiscount)}</span>
          </div>

          {/* Discounts */}
          {breakdown.discounts.length > 0 && (
            <div className="border-t border-slate-100 pt-4">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-emerald-600/70">Discounts (−)</span>
              {breakdown.discounts.map((discount, idx) => (
                <div key={idx} className="flex justify-between mb-2 last:mb-0 text-emerald-700 font-medium">
                  <span>{discount.name} <span className="text-xs ml-1 opacity-70">({discount.percentage}%)</span></span>
                  <span>−{formatCurrency(discount.amount)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between border-t border-slate-100 pt-4 font-bold text-slate-700">
            <span>Subtotal (After Discounts)</span>
            <span>{formatCurrency(breakdown.subtotalAfterDiscount)}</span>
          </div>

          {/* GST */}
          <div className="flex justify-between border-t border-slate-100 pt-4 text-slate-500">
            <span>Goods & Services Tax (GST {breakdown.gstPercentage}%)</span>
            <span>{formatCurrency(breakdown.gstAmount)}</span>
          </div>
        </div>
      </div>

      {/* Footer Total */}
      <div className="bg-[#E8F4FD] p-6 md:p-8 border-t border-[#2E75B6]/20">
        <div className="flex items-center justify-between">
          <div>
            <span className="block text-sm font-bold uppercase tracking-widest text-[#2E75B6]">
              Total Premium
            </span>
            <span className="text-xs font-medium text-[#1F4E79]/70 mt-1 block">
              {paymentFrequency === 'monthly' ? 'Billed Monthly (inc. 5% surcharge)' : 
               paymentFrequency === 'quarterly' ? 'Billed Quarterly (inc. 2% surcharge)' : 
               'Billed Annually'}
            </span>
          </div>
          <div className="text-right">
            <span className="text-3xl font-black text-[#1F4E79] md:text-4xl">
              {paymentFrequency === 'monthly' ? formatCurrency(breakdown.monthlyPremium) :
               paymentFrequency === 'quarterly' ? formatCurrency(breakdown.quarterlyPremium) :
               formatCurrency(breakdown.totalAnnualPremium)}
            </span>
            <span className="block text-sm font-medium text-[#1F4E79]/70 mt-1">
              /{paymentFrequency === 'annual' ? 'yr' : paymentFrequency === 'quarterly' ? 'qtr' : 'mo'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
