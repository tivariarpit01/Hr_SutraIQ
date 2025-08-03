'use client';
import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2 } from 'lucide-react';

type WorkHistoryEntry = { company: string; jobTitle: string; duration: string };

interface WorkHistoryInputProps {
  workHistory: WorkHistoryEntry[];
  setWorkHistory: React.Dispatch<React.SetStateAction<WorkHistoryEntry[]>>;
}

export function WorkHistoryInput({ workHistory, setWorkHistory }: WorkHistoryInputProps) {
  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const newWorkHistory = [...workHistory];
    newWorkHistory[index] = { ...newWorkHistory[index], [e.target.name]: e.target.value };
    setWorkHistory(newWorkHistory);
  };

  const addWorkHistory = () => {
    setWorkHistory([...workHistory, { company: '', jobTitle: '', duration: '' }]);
  };

  const removeWorkHistory = (index: number) => {
    setWorkHistory(workHistory.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <Label>Work History</Label>
      {workHistory.map((job, index) => (
        <div key={index} className="flex items-end gap-2 p-2 border rounded-md">
          <div className="grid gap-1 flex-1"><Label className="text-xs">Company</Label><Input name="company" value={job.company} onChange={(e) => handleChange(index, e)} /></div>
          <div className="grid gap-1 flex-1"><Label className="text-xs">Job Title</Label><Input name="jobTitle" value={job.jobTitle} onChange={(e) => handleChange(index, e)} /></div>
          <div className="grid gap-1 w-32"><Label className="text-xs">Duration</Label><Input name="duration" value={job.duration} onChange={(e) => handleChange(index, e)} /></div>
          <Button type="button" variant="ghost" size="icon" onClick={() => removeWorkHistory(index)}><Trash2 className="h-4 w-4" /></Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addWorkHistory}><PlusCircle className="mr-2 h-4 w-4" />Add Work History</Button>
    </div>
  );
}