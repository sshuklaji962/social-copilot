'use client';

import { Check, X } from 'lucide-react';
import { plans } from '@/lib/planData';
import { formatCurrency, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useQuoteContext } from '@/context/QuoteContext';
import type { PlanName, Plan } from '@/types/quote';
import { useRouter } from 'next/navigation';

interface PlanComparisonTableProps {
  recommendedPlan: PlanName;
}

export default function PlanComparisonTable({ recommendedPlan }: PlanComparisonTableProps) {
  const router = useRouter();
  const { setSelectedPlan, setCurrentStep } = useQuoteContext();

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setCurrentStep(5);
    router.push('/quote/breakdown');
  };

  return (
    <div className="pt-8">
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead>
            <tr>
              <th className="w-1/5 border-b border-r border-slate-200 bg-slate-50 p-6 align-bottom">
                <h3 className="text-lg font-bold text-[#1F4E79]">Compare Plans</h3>
                <p className="mt-1 text-xs font-normal text-slate-500">Pick the tier that fits your needs</p>
              </th>
              {plans.map((plan) => {
                const isRecommended = plan.name === recommendedPlan;
                return (
                  <th 
                    key={plan.name} 
                    className={cn(
                      "w-1/5 border-b border-slate-200 p-6 align-bottom relative transition-colors",
                      isRecommended ? "bg-[#E8F4FD]" : "bg-white",
                      plan.name !== 'Elite' && "border-r"
                    )}
                  >
                    {isRecommended && (
                      <div className="absolute top-0 left-0 right-0 flex justify-center -translate-y-1/2">
                        <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#1F4E79] shadow-sm">
                          AI Recommended
                        </span>
                      </div>
                    )}
                    <h4 className={cn("text-xl font-extrabold", isRecommended ? "text-[#1F4E79]" : "text-slate-800")}>
                      {plan.name}
                    </h4>
                    <div className="mt-2 text-2xl font-black text-[#2E75B6]">
                      {formatCurrency(plan.basePremium)}<span className="text-xs font-normal text-slate-500">/yr*</span>
                    </div>
                    
                    <Button 
                      onClick={() => handleSelectPlan(plan)}
                      className={cn(
                        "mt-4 w-full font-bold", 
                        isRecommended ? "bg-[#1F4E79] text-white hover:bg-[#153655]" : "bg-slate-100 text-[#1F4E79] hover:bg-slate-200 border border-slate-200 block"
                      )}
                    >
                      Select Plan
                    </Button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {/* Sum Insured */}
            <tr>
              <td className="border-r border-slate-200 bg-slate-50 px-6 py-4 font-semibold text-slate-700">Base Sum Insured</td>
              {plans.map((p) => (
                <td key={`sum-${p.name}`} className={cn("px-6 py-4 font-medium", p.name === recommendedPlan && "bg-[#E8F4FD]/30", p.name !== 'Elite' && "border-r border-slate-100")}>
                  {formatCurrency(p.sumInsured)}
                </td>
              ))}
            </tr>
            
            {/* Room Rent */}
            <tr>
              <td className="border-r border-slate-200 bg-slate-50 px-6 py-4 font-semibold text-slate-700">Room Rent Limit</td>
              {plans.map((p) => (
                <td key={`room-${p.name}`} className={cn("px-6 py-4 text-slate-600", p.name === recommendedPlan && "bg-[#E8F4FD]/30", p.name !== 'Elite' && "border-r border-slate-100")}>
                  {p.roomRentLimit}
                </td>
              ))}
            </tr>

            {/* Network Hospitals */}
            <tr>
              <td className="border-r border-slate-200 bg-slate-50 px-6 py-4 font-semibold text-slate-700">Network Hospitals</td>
              {plans.map((p) => (
                <td key={`hosp-${p.name}`} className={cn("px-6 py-4 text-slate-600", p.name === recommendedPlan && "bg-[#E8F4FD]/30", p.name !== 'Elite' && "border-r border-slate-100")}>
                  {p.networkHospitals.toLocaleString()}+ Cashless
                </td>
              ))}
            </tr>

            {/* Co-pay */}
            <tr>
              <td className="border-r border-slate-200 bg-slate-50 px-6 py-4 font-semibold text-slate-700">Co-Pay</td>
              {plans.map((p) => (
                <td key={`copay-${p.name}`} className={cn("px-6 py-4", p.name === recommendedPlan && "bg-[#E8F4FD]/30", p.name !== 'Elite' && "border-r border-slate-100")}>
                  {p.copayPercentage > 0 ? (
                    <span className="text-amber-600 font-medium">{p.copayPercentage}%</span>
                  ) : (
                    <span className="text-emerald-600 font-bold">No Co-pay</span>
                  )}
                </td>
              ))}
            </tr>

            {/* Common Features dynamically mapped using Elite as baseline since it has everything */}
            {plans[3].features.map((feature, featureIndex) => {
              return (
                <tr key={`feat-${featureIndex}`}>
                  <td className="border-r border-slate-200 bg-slate-50 px-6 py-4 font-semibold text-slate-700">
                    {feature.name}
                  </td>
                  {plans.map((p) => {
                    const hasFeature = p.features.find(f => f.name === feature.name)?.included;
                    return (
                      <td key={`feat-${p.name}-${featureIndex}`} className={cn("px-6 py-4 text-center", p.name === recommendedPlan && "bg-[#E8F4FD]/30", p.name !== 'Elite' && "border-r border-slate-100")}>
                        {hasFeature ? (
                          <Check className="mx-auto size-5 text-emerald-500" strokeWidth={3} />
                        ) : (
                          <X className="mx-auto size-5 text-slate-300" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
