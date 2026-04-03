'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { cn } from '@/lib/utils';
import type { FamilyMember, PreExistingCondition, Gender, SmokingStatus } from '@/types/quote';

interface FamilyMemberCardProps {
  member: FamilyMember;
  index: number;
  onUpdate: (updates: Partial<FamilyMember>) => void;
  onRemove: () => void;
  errors?: Record<string, string>;
  totalMembers: number; // to disable the remove button if it's the last one, or maybe show always if > 0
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

export default function FamilyMemberCard({
  member,
  index,
  onUpdate,
  onRemove,
  errors = {},
  totalMembers,
}: FamilyMemberCardProps) {
  const handleConditionChange = (condition: PreExistingCondition, checked: boolean) => {
    let current = member.preExistingConditions || [];

    if (condition === 'none' && checked) {
      current = ['none'];
    } else if (checked) {
      current = [...current.filter((c) => c !== 'none'), condition];
    } else {
      current = current.filter((c) => c !== condition);
      if (current.length === 0) current = ['none'];
    }

    onUpdate({ preExistingConditions: current });
  };

  return (
    <div className="relative mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-100 pb-4 md:flex-row md:items-center md:justify-between">
        <h3 className="text-xl font-bold text-[#1F4E79]">
          Member {index + 1}
          {member.relation ? ` — ${member.relation}` : ''}
        </h3>

        {totalMembers > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onRemove}
            className="text-destructive hover:bg-destructive/10 hover:text-destructive md:ml-auto"
          >
            <Trash2 className="mr-2 size-4" /> Remove Member
          </Button>
        )}
      </div>

      <div className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Relation */}
          <div className="space-y-2">
            <Label>Relation</Label>
            <Select
              value={member.relation || ''}
              onValueChange={(val) => onUpdate({ relation: val as 'spouse' | 'son' | 'daughter' })}
            >
              <SelectTrigger className={cn('w-full', errors.relation && 'border-destructive')}>
                <SelectValue placeholder="Select relation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="spouse">Spouse</SelectItem>
                <SelectItem value="son">Son</SelectItem>
                <SelectItem value="daughter">Daughter</SelectItem>
              </SelectContent>
            </Select>
            {errors.relation && <p className="text-xs text-destructive">{errors.relation}</p>}
          </div>

          {/* Age */}
          <div className="space-y-2">
            <Label htmlFor={`age-${index}`}>Age (0-80)</Label>
            <Input
              id={`age-${index}`}
              type="number"
              value={member.age || ''}
              onChange={(e) => onUpdate({ age: parseInt(e.target.value, 10) || undefined })}
              placeholder="e.g. 35"
              className={errors.age ? 'border-destructive' : ''}
              min={0}
              max={80}
            />
            {errors.age && <p className="text-xs text-destructive">{errors.age}</p>}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Gender */}
          <div className="space-y-3">
            <Label>Gender</Label>
            <RadioGroup
              value={member.gender || ''}
              onValueChange={(val) => onUpdate({ gender: val as Gender })}
              className="flex gap-6"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="male" id={`gender-m-${index}`} />
                <Label htmlFor={`gender-m-${index}`}>Male</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="female" id={`gender-f-${index}`} />
                <Label htmlFor={`gender-f-${index}`}>Female</Label>
              </div>
            </RadioGroup>
            {errors.gender && <p className="text-xs text-destructive">{errors.gender}</p>}
          </div>

          {/* Smoking Status */}
          <div className="space-y-3">
            <Label>Smoking Status</Label>
            <RadioGroup
              value={member.smokingStatus || ''}
              onValueChange={(val) => onUpdate({ smokingStatus: val as SmokingStatus })}
              className="flex gap-4"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="non-smoker" id={`smoke-none-${index}`} />
                <Label htmlFor={`smoke-none-${index}`}>Non</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="occasional" id={`smoke-occ-${index}`} />
                <Label htmlFor={`smoke-occ-${index}`}>Occasional</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="regular" id={`smoke-reg-${index}`} />
                <Label htmlFor={`smoke-reg-${index}`}>Regular</Label>
              </div>
            </RadioGroup>
            {errors.smokingStatus && <p className="text-xs text-destructive">{errors.smokingStatus}</p>}
          </div>
        </div>

        {/* Pre-existing Conditions */}
        <div className="space-y-4 rounded-xl border border-slate-100 bg-slate-50 p-6">
          <Label>Pre-existing Conditions</Label>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {PRE_EXISTING_CONDITIONS.map((cond) => {
              const isChecked = (member.preExistingConditions || []).includes(cond.value);
              return (
                <div key={cond.value} className="flex items-center gap-2">
                  <Checkbox
                    id={`cond-${index}-${cond.value}`}
                    checked={isChecked}
                    onCheckedChange={(checked) => handleConditionChange(cond.value, checked as boolean)}
                  />
                  <Label htmlFor={`cond-${index}-${cond.value}`} className="font-normal text-sm">
                    {cond.label}
                  </Label>
                </div>
              );
            })}
          </div>
          {errors.preExistingConditions && (
            <p className="mt-2 text-xs text-destructive">{errors.preExistingConditions}</p>
          )}
        </div>
      </div>
    </div>
  );
}
