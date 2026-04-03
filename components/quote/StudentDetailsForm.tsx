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
import { Switch } from '@/components/ui/switch';
import { countries } from '@/lib/countries';
import { cn } from '@/lib/utils';
import type { CourseType, InstitutionType, StudentDetails, StudyType } from '@/types/quote';

interface StudentDetailsFormProps {
  data: Partial<StudentDetails>;
  onChange: (updates: Partial<StudentDetails>) => void;
  errors: Record<string, string>;
}

export default function StudentDetailsForm({
  data,
  onChange,
  errors,
}: StudentDetailsFormProps) {
  const isInternational = data.studyType === 'international';

  return (
    <div className="mt-12 rounded-2xl border-2 border-[#1F4E79]/20 bg-[#E8F4FD]/50 p-6 md:p-8">
      <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-[#1F4E79]">
        🎓 Student Details
      </h3>

      <div className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="institutionName">Institution Name</Label>
            <Input
              id="institutionName"
              value={data.institutionName || ''}
              onChange={(e) => onChange({ institutionName: e.target.value })}
              placeholder="e.g. Oxford University"
              className={cn('bg-white', errors.institutionName && 'border-destructive')}
            />
            {errors.institutionName && (
              <p className="text-xs text-destructive">{errors.institutionName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Institution Type</Label>
            <Select
              value={data.institutionType || ''}
              onValueChange={(val) => onChange({ institutionType: val as InstitutionType })}
            >
              <SelectTrigger className={cn('w-full bg-white', errors.institutionType && 'border-destructive')}>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="school">School</SelectItem>
                <SelectItem value="college">College</SelectItem>
                <SelectItem value="university">University</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.institutionType && (
              <p className="text-xs text-destructive">{errors.institutionType}</p>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <Label>Study Type</Label>
          <RadioGroup
            value={data.studyType || ''}
            onValueChange={(val) => onChange({ studyType: val as StudyType })}
            className="flex gap-6"
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem value="domestic" id="study-dom" />
              <Label htmlFor="study-dom">Domestic (India)</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="international" id="study-int" />
              <Label htmlFor="study-int">International (Abroad)</Label>
            </div>
          </RadioGroup>
          {errors.studyType && (
            <p className="text-xs text-destructive">{errors.studyType}</p>
          )}
        </div>

        {isInternational && (
          <div className="grid gap-6 rounded-xl border border-[#2E75B6]/30 bg-white p-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Country of Study</Label>
              <Select
                value={data.countryOfStudy || ''}
                onValueChange={(val) => onChange({ countryOfStudy: val as string })}
              >
                <SelectTrigger className={cn('w-full', errors.countryOfStudy && 'border-destructive')}>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.countryOfStudy && (
                <p className="text-xs text-destructive">{errors.countryOfStudy}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cityOfStudy">University City</Label>
              <Input
                id="cityOfStudy"
                value={data.cityOfStudy || ''}
                onChange={(e) => onChange({ cityOfStudy: e.target.value })}
                placeholder="e.g. London"
                className={errors.cityOfStudy ? 'border-destructive' : ''}
              />
              {errors.cityOfStudy && (
                <p className="text-xs text-destructive">{errors.cityOfStudy}</p>
              )}
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <Label>Course Type</Label>
            <RadioGroup
              value={data.courseType || ''}
              onValueChange={(val) => onChange({ courseType: val as CourseType })}
              className="flex gap-4"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="undergraduate" id="course-ug" />
                <Label htmlFor="course-ug">UG</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="postgraduate" id="course-pg" />
                <Label htmlFor="course-pg">PG</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="diploma" id="course-dip" />
                <Label htmlFor="course-dip">Diploma</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="other" id="course-oth" />
                <Label htmlFor="course-oth">Other</Label>
              </div>
            </RadioGroup>
            {errors.courseType && (
              <p className="text-xs text-destructive">{errors.courseType}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Course Duration</Label>
            <Select
              value={data.courseDuration?.toString() || ''}
              onValueChange={(val) => onChange({ courseDuration: parseInt(val as string, 10) })}
            >
              <SelectTrigger className={cn('w-full bg-white', errors.courseDuration && 'border-destructive')}>
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6].map((years) => (
                  <SelectItem key={years} value={years.toString()}>
                    {years} Year{years > 1 ? 's' : ''}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.courseDuration && (
              <p className="text-xs text-destructive">{errors.courseDuration}</p>
            )}
          </div>
        </div>

        <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Label className="text-sm font-semibold">Sports / Physical Activities</Label>
              <p className="text-xs text-slate-500">
                Participation in university sports or athletics teams
              </p>
            </div>
            <Switch
              checked={!!data.sportsActivities}
              onCheckedChange={(checked) => onChange({ sportsActivities: checked })}
              className="data-[state=checked]:bg-[#1F4E79]"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <Label className="text-sm font-semibold">Laboratory / Science Activities</Label>
              <p className="text-xs text-slate-500">
                Course involves hazardous lab work or experiments
              </p>
            </div>
            <Switch
              checked={!!data.labActivities}
              onCheckedChange={(checked) => onChange({ labActivities: checked })}
              className="data-[state=checked]:bg-[#1F4E79]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
