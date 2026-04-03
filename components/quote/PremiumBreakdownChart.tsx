'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { formatCurrency } from '@/lib/utils';
import type { QuoteBreakdown } from '@/types/quote';

interface PremiumBreakdownChartProps {
  breakdown: QuoteBreakdown;
}

export default function PremiumBreakdownChart({ breakdown }: PremiumBreakdownChartProps) {
  // Let's build a dataset for a horizontal bar chart where we show the components contributing to the final cost.
  
  const data = [
    {
      name: 'Base Premium',
      amount: breakdown.basePremium,
      fill: '#2E75B6', // secondary blue
      type: 'base'
    },
    ...breakdown.loadings.map(ld => ({
      name: ld.name.replace(' Loading', ''), // Shorten names for axis
      amount: ld.amount,
      fill: '#e11d48', // rose-600
      type: 'loading'
    })),
    ...breakdown.discounts.map(ds => ({
      name: ds.name.replace(' Discount', ''),
      amount: -Math.abs(ds.amount), // Display as negative inherently
      fill: '#059669', // emerald-600
      type: 'discount'
    })),
    {
      name: 'GST (18%)',
      amount: breakdown.gstAmount,
      fill: '#64748b', // slate-500
      type: 'tax'
    }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
          <p className="font-bold text-slate-700">{data.name}</p>
          <p className="mt-1 font-medium" style={{ color: data.fill }}>
            {data.type === 'discount' ? '−' : ''}{formatCurrency(Math.abs(data.amount))}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-full min-h-[400px] w-full rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm flex flex-col">
      <h3 className="mb-6 font-extrabold text-[#1F4E79] md:text-xl">Cost Drivers</h3>
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%" minHeight={300}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
            <XAxis 
              type="number" 
              tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
              stroke="#94A3B8"
              fontSize={12}
            />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={120}
              stroke="#64748B"
              fontSize={11}
              fontWeight={500}
              tick={{ fill: '#475569' }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(241, 245, 249, 0.5)' }} />
            <Bar 
              dataKey="amount" 
              radius={[0, 4, 4, 0]}
              barSize={24}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-500">
        <div className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-[#2E75B6]"></span> Base</div>
        <div className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-rose-600"></span> Loadings (+)</div>
        <div className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-emerald-600"></span> Discounts (−)</div>
        <div className="flex items-center gap-1.5"><span className="size-3 rounded-sm bg-slate-500"></span> Taxes</div>
      </div>
    </div>
  );
}
