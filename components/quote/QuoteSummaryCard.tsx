'use client';

import { 
  FileText, Calendar, CheckCircle2, AlertTriangle, Building, 
  MapPin, Stethoscope, Briefcase, GraduationCap 
} from 'lucide-react';
import type { QuoteSession } from '@/types/quote';
import { formatCurrency } from '@/lib/utils';
import { format } from 'date-fns';

interface QuoteSummaryCardProps {
  session: QuoteSession;
}

export default function QuoteSummaryCard({ session }: QuoteSummaryCardProps) {
  if (!session.policyHolder || !session.selectedPlan) return null;

  const ph = session.policyHolder;
  const p = session.selectedPlan;

  return (
    <div className="space-y-6">
      {/* Meta Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#2E75B6]/20 bg-[#E8F4FD]/50 p-5 md:flex-row md:items-center md:justify-between text-sm">
        <div className="flex items-center gap-2 font-bold text-[#1F4E79]">
          <FileText className="size-4" />
          Ref: {session.id}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-slate-600">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-slate-800">Generated:</span>
            {session.createdAt && !isNaN(new Date(session.createdAt).getTime()) ? format(new Date(session.createdAt), 'MMM dd, yyyy') : 'N/A'}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="size-4 text-slate-400" />
            <span className="font-semibold text-slate-800">Valid Till:</span>
            {session.expiresAt && !isNaN(new Date(session.expiresAt).getTime()) ? format(new Date(session.expiresAt), 'MMM dd, yyyy') : 'N/A'}
          </div>
        </div>
      </div>

      {/* Selected Plan Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-[#1F4E79] border-b border-slate-100 pb-3">
          Coverage Overview
        </h3>
        
        <div className="mb-6 grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Plan Tier</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-800">{p.name}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Base Cover</p>
            <p className="mt-1 text-2xl font-extrabold text-[#2E75B6]">{formatCurrency(p.sumInsured)}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Total Annual</p>
            <p className="mt-1 text-2xl font-black text-[#1F4E79]">
              {session.quoteBreakdown ? formatCurrency(session.quoteBreakdown.totalAnnualPremium) : 'N/A'}
            </p>
          </div>
        </div>

        <div className="grid gap-6 rounded-xl bg-slate-50 p-5 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">Included Core Features</p>
            <ul className="space-y-2">
              {p.features.filter(f => f.included).slice(0, 4).map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  {f.name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">Noticeable Limits</p>
            <ul className="space-y-2">
               <li className="flex items-start gap-2 text-sm text-slate-600">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                  Room Rent: {p.roomRentLimit}
               </li>
               <li className="flex items-start gap-2 text-sm text-slate-600">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                  Co-pay: {p.copayPercentage}% 
               </li>
               <li className="flex items-start gap-2 text-sm text-slate-600">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                  Network: {p.networkHospitals.toLocaleString()} Hospitals
               </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Primary Holder Info */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="bg-[#1F4E79] px-6 py-4 text-white">
          <h3 className="font-bold flex items-center gap-2">
            <Building className="size-4 opacity-70" />
            Policyholder Demographics
          </h3>
        </div>
        <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-slate-400 font-semibold mb-1">Name</p>
            <p className="font-medium text-slate-800">{ph.name}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold mb-1">Age / Gender</p>
            <p className="font-medium text-slate-800 capitalize">{ph.age} / {ph.gender}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold mb-1">Contact</p>
            <p className="font-medium text-slate-800 text-sm">{ph.email}</p>
            <p className="font-medium text-slate-800 text-sm mt-0.5">+91 {ph.phone}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold mb-1">Location</p>
            <p className="font-medium text-slate-800 capitalize flex items-center gap-1">
              <MapPin className="size-3 text-slate-400" /> {ph.city}, {ph.state}
            </p>
          </div>
        </div>
        <div className="border-t border-slate-100 bg-slate-50/50 p-6 grid gap-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-1 text-slate-700 font-semibold mb-2">
              <Stethoscope className="size-4 text-rose-500" /> Health Stats
            </div>
            <p className="text-sm font-medium text-slate-600">BMI: {ph.bmi}</p>
            <p className="text-sm font-medium text-slate-600 capitalize">Smoker: {ph.smokingStatus}</p>
            <p className="text-sm font-medium text-slate-600 capitalize mt-1 text-rose-700">
              Conditions: {ph.preExistingConditions?.join(', ') || 'None'}
            </p>
          </div>
          <div>
             <div className="flex items-center gap-1 text-slate-700 font-semibold mb-2">
              <Briefcase className="size-4 text-amber-500" /> Financials
            </div>
            <p className="text-sm font-medium text-slate-600 capitalize">Occupation: {ph.occupation}</p>
            <p className="text-sm font-medium text-slate-600">Income Bracket: {ph.annualIncome}</p>
          </div>
        </div>
      </div>

      {session.insuranceType === 'student' && session.studentDetails && (
        <div className="rounded-xl border border-slate-200 bg-emerald-50/30 p-6 shadow-sm">
           <h3 className="mb-4 text-sm font-bold text-emerald-800 flex items-center gap-2">
            <GraduationCap className="size-5" />
            Student Configuration
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div><span className="block text-xs text-slate-500">Institution</span> <span className="font-medium">{session.studentDetails.institutionName}</span></div>
            <div><span className="block text-xs text-slate-500">Study Location</span> <span className="font-medium capitalize">{session.studentDetails.studyType}</span></div>
            <div><span className="block text-xs text-slate-500">Hazards</span> <span className="font-medium">{session.studentDetails.labActivities || session.studentDetails.sportsActivities ? 'Yes' : 'No'}</span></div>
          </div>
        </div>
      )}

      {session.insuranceType === 'family' && session.familyMembers.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-bold text-[#1F4E79]">Included Family Members ({session.familyMembers.length})</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {session.familyMembers.map((member, i) => (
                <div key={i} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                 <p className="font-bold text-slate-800">{member.relation}</p>
                 <p className="text-xs text-slate-500 mt-1 capitalize">Age {member.age} • {member.gender}</p>
                 <p className="text-xs text-slate-500 mt-1">Conditions: {member.preExistingConditions?.join(', ')}</p>
                </div>
              ))}
            </div>
        </div>
      )}

    </div>
  );
}
