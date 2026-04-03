'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { calculateBMI, cn } from '@/lib/utils';
import { indianStates } from '@/lib/states';
import type {
  AlcoholConsumption,
  Gender,
  IncomeRange,
  PolicyHolder,
  PreExistingCondition,
  SmokingStatus,
} from '@/types/quote';

interface PersonalDetailsFormProps {
  data: Partial<PolicyHolder>;
  onChange: (updates: Partial<PolicyHolder>) => void;
  errors: Record<string, string>;
  isStudent: boolean;
}

const PRE_EXISTING_CONDITIONS: { label: string; value: PreExistingCondition }[] = [
  { label: 'Diabetes', value: 'diabetes' },
  { label: 'Hypertension', value: 'hypertension' },
  { label: 'Heart Disease', value: 'heart-disease' },
  { label: 'Asthma', value: 'asthma' },
  { label: 'Thyroid', value: 'thyroid' },
  { label: 'Cancer History', value: 'cancer-history' },
  { label: 'Kidney Disease', value: 'kidney-disease' },
  { label: 'Orthopaedic Issues', value: 'orthopaedic-issues' },
  { label: 'Mental Health', value: 'mental-health' },
  { label: 'None', value: 'none' },
];

export default function PersonalDetailsForm({
  data,
  onChange,
  errors,
  isStudent,
}: PersonalDetailsFormProps) {
  const handleConditionChange = (condition: PreExistingCondition, checked: boolean) => {
    let current = data.preExistingConditions || [];

    if (condition === 'none' && checked) {
      current = ['none'];
    } else if (checked) {
      current = [...current.filter((c) => c !== 'none'), condition];
    } else {
      current = current.filter((c) => c !== condition);
      if (current.length === 0) current = ['none'];
    }

    onChange({ preExistingConditions: current });
  };

  const currentBMI = calculateBMI(data.heightCm || 0, data.weightKg || 0);

  return (
    <div className="space-y-8">
      {/* Basic Info */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={data.name || ''}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="John Doe"
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <Input
            id="age"
            type="number"
            value={data.age || ''}
            onChange={(e) => onChange({ age: parseInt(e.target.value, 10) || undefined })}
            placeholder={isStudent ? '16 - 25' : '18 - 65'}
            className={errors.age ? 'border-destructive' : ''}
          />
          {errors.age && <p className="text-xs text-destructive">{errors.age}</p>}
        </div>
      </div>

      <div className="space-y-3">
        <Label>Gender</Label>
        <RadioGroup
          value={data.gender || ''}
          onValueChange={(val) => onChange({ gender: val as Gender })}
          className="flex gap-6"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="male" id="gender-male" />
            <Label htmlFor="gender-male">Male</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="female" id="gender-female" />
            <Label htmlFor="gender-female">Female</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="other" id="gender-other" />
            <Label htmlFor="gender-other">Other</Label>
          </div>
        </RadioGroup>
        {errors.gender && <p className="text-xs text-destructive">{errors.gender}</p>}
      </div>

      {/* Contact & Location */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={data.email || ''}
            onChange={(e) => onChange({ email: e.target.value })}
            placeholder="you@example.com"
            className={errors.email ? 'border-destructive' : ''}
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            value={data.phone || ''}
            onChange={(e) => onChange({ phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
            placeholder="10-digit number"
            className={errors.phone ? 'border-destructive' : ''}
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={data.city || ''}
            onChange={(e) => onChange({ city: e.target.value })}
            placeholder="e.g. Mumbai"
            className={errors.city ? 'border-destructive' : ''}
          />
          {errors.city && <p className="text-xs text-destructive">{errors.city}</p>}
        </div>

        <div className="space-y-2">
          <Label>State</Label>
          <Select value={data.state || ''} onValueChange={(val) => onChange({ state: val as string })}>
            <SelectTrigger className={cn('w-full', errors.state && 'border-destructive')}>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              {indianStates.map((state) => (
                <SelectItem key={state} value={state}>
                  {state}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.state && <p className="text-xs text-destructive">{errors.state}</p>}
        </div>
      </div>

      {/* Financials */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Annual Income</Label>
          <Select
            value={data.annualIncome || ''}
            onValueChange={(val) => onChange({ annualIncome: val as IncomeRange })}
          >
            <SelectTrigger className={cn('w-full', errors.annualIncome && 'border-destructive')}>
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="below-3">Below ₹3 Lakhs</SelectItem>
              <SelectItem value="3-5">₹3 - 5 Lakhs</SelectItem>
              <SelectItem value="5-10">₹5 - 10 Lakhs</SelectItem>
              <SelectItem value="10-20">₹10 - 20 Lakhs</SelectItem>
              <SelectItem value="20-50">₹20 - 50 Lakhs</SelectItem>
              <SelectItem value="above-50">Above ₹50 Lakhs</SelectItem>
            </SelectContent>
          </Select>
          {errors.annualIncome && <p className="text-xs text-destructive">{errors.annualIncome}</p>}
        </div>

        <div className="space-y-2">
          <Label>Occupation</Label>
          <Select value={data.occupation || ''} onValueChange={(val) => onChange({ occupation: val as string })}>
            <SelectTrigger className={cn('w-full', errors.occupation && 'border-destructive')}>
              <SelectValue placeholder="Select occupation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Salaried">Salaried</SelectItem>
              <SelectItem value="Self-Employed">Self-Employed</SelectItem>
              <SelectItem value="Business">Business</SelectItem>
              <SelectItem value="Student">Student</SelectItem>
              <SelectItem value="Homemaker">Homemaker</SelectItem>
              <SelectItem value="Retired">Retired</SelectItem>
            </SelectContent>
          </Select>
          {errors.occupation && <p className="text-xs text-destructive">{errors.occupation}</p>}
        </div>
      </div>

      {/* Health Metrics */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h4 className="mb-4 text-sm font-semibold text-[#1F4E79]">Health Metrics</h4>
        
        <div className="grid items-start gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input
              id="height"
              type="number"
              value={data.heightCm || ''}
              onChange={(e) => onChange({ heightCm: parseInt(e.target.value, 10) || undefined })}
              placeholder="e.g. 175"
              className={errors.heightCm ? 'border-destructive' : ''}
            />
            {errors.heightCm && <p className="text-xs text-destructive">{errors.heightCm}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              value={data.weightKg || ''}
              onChange={(e) => onChange({ weightKg: parseInt(e.target.value, 10) || undefined })}
              placeholder="e.g. 70"
              className={errors.weightKg ? 'border-destructive' : ''}
            />
            {errors.weightKg && <p className="text-xs text-destructive">{errors.weightKg}</p>}
          </div>

          <div className="space-y-2">
            <Label>Computed BMI</Label>
            <div className="flex h-10 items-center">
              {currentBMI > 0 ? (
                <span className={cn(
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
                  currentBMI >= 18.5 && currentBMI <= 24.9 ? "bg-emerald-100 text-emerald-800" :
                  currentBMI >= 25 && currentBMI <= 29.9 ? "bg-amber-100 text-amber-800" :
                  "bg-rose-100 text-rose-800"
                )}>
                  {currentBMI} — {
                    currentBMI < 18.5 ? "Underweight" :
                    currentBMI <= 24.9 ? "Normal" :
                    currentBMI <= 29.9 ? "Overweight" : "Obese"
                  }
                </span>
              ) : (
                <span className="text-sm text-slate-400">Enter height & weight</span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <Label>Smoking Status</Label>
            <RadioGroup
              value={data.smokingStatus || ''}
              onValueChange={(val) => onChange({ smokingStatus: val as SmokingStatus })}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="non-smoker" id="smoke-none" />
                <Label htmlFor="smoke-none">Non-Smoker</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="occasional" id="smoke-occ" />
                <Label htmlFor="smoke-occ">Occasional</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="regular" id="smoke-reg" />
                <Label htmlFor="smoke-reg">Regular</Label>
              </div>
            </RadioGroup>
            {errors.smokingStatus && <p className="text-xs text-destructive">{errors.smokingStatus}</p>}
          </div>

          <div className="space-y-3">
            <Label>Alcohol Consumption</Label>
            <RadioGroup
              value={data.alcoholConsumption || ''}
              onValueChange={(val) => onChange({ alcoholConsumption: val as AlcoholConsumption })}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="none" id="alc-none" />
                <Label htmlFor="alc-none">Non-Drinker</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="occasional" id="alc-occ" />
                <Label htmlFor="alc-occ">Occasional</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="regular" id="alc-reg" />
                <Label htmlFor="alc-reg">Regular</Label>
              </div>
            </RadioGroup>
            {errors.alcoholConsumption && <p className="text-xs text-destructive">{errors.alcoholConsumption}</p>}
          </div>
        </div>
      </div>

      {/* Pre-existing Conditions */}
      <div className="space-y-4">
        <Label>Pre-existing Conditions</Label>
        <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 p-6 md:grid-cols-3">
          {PRE_EXISTING_CONDITIONS.map((cond) => {
            const isChecked = (data.preExistingConditions || []).includes(cond.value);
            return (
              <div key={cond.value} className="flex items-center gap-2">
                <Checkbox
                  id={`cond-${cond.value}`}
                  checked={isChecked}
                  onCheckedChange={(checked) => handleConditionChange(cond.value, checked as boolean)}
                />
                <Label htmlFor={`cond-${cond.value}`} className="font-normal">{cond.label}</Label>
              </div>
            );
          })}
        </div>
        {errors.preExistingConditions && <p className="text-xs text-destructive">{errors.preExistingConditions}</p>}
      </div>
    </div>
  );
}
