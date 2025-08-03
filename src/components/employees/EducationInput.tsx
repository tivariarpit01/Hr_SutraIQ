'use client';
import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2 } from 'lucide-react';

type EducationEntry = { degree: string; institution: string; year: number | '' };

interface EducationInputProps {
  education: EducationEntry[];
  setEducation: React.Dispatch<React.SetStateAction<EducationEntry[]>>;
}

export function EducationInput({ education, setEducation }: EducationInputProps) {
  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const newEducation = [...education];
    const value = e.target.name === 'year' ? parseInt(e.target.value) || '' : e.target.value;
    newEducation[index] = { ...newEducation[index], [e.target.name]: value };
    setEducation(newEducation);
  };

  const addEducation = () => {
    setEducation([...education, { degree: '', institution: '', year: '' }]);
  };

  const removeEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <Label>Education</Label>
      {education.map((edu, index) => (
        <div key={index} className="flex items-end gap-2 p-2 border rounded-md">
          <div className="grid gap-1 flex-1"><Label className="text-xs">Degree</Label><Input name="degree" value={edu.degree} onChange={(e) => handleChange(index, e)} /></div>
          <div className="grid gap-1 flex-1"><Label className="text-xs">Institution</Label><Input name="institution" value={edu.institution} onChange={(e) => handleChange(index, e)} /></div>
          <div className="grid gap-1 w-24"><Label className="text-xs">Year</Label><Input name="year" type="number" value={edu.year} onChange={(e) => handleChange(index, e)} /></div>
          <Button type="button" variant="ghost" size="icon" onClick={() => removeEducation(index)}><Trash2 className="h-4 w-4" /></Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addEducation}><PlusCircle className="mr-2 h-4 w-4" />Add Education</Button>
    </div>
  );
}