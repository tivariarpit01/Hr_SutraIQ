'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Employee } from '@/types';
import { format } from 'date-fns';
import { SkillsInput } from '@/components/employees/SkillsInput';
import { EducationInput } from '@/components/employees/EducationInput';
import { WorkHistoryInput } from '@/components/employees/WorkHistoryInput';
import { Separator } from '@/components/ui/separator';
import * as React from 'react';

export default function EditEmployeeForm({ employee }: { employee: Employee }) {
  const [formData, setFormData] = useState({
    fullName: employee.fullName,
    designation: employee.designation,
    department: employee.department,
    workType: employee.workType,
    status: employee.status,
    dateOfJoining: format(new Date(employee.dateOfJoining), 'yyyy-MM-dd'),
    skills: employee.skills || [],
    education: employee.education || [],
    workHistory: employee.workHistory || [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const setSkills = (action: React.SetStateAction<string[]>) => {
    setFormData(prev => ({ ...prev, skills: typeof action === 'function' ? action(prev.skills) : action }));
  };
  const setEducation = (action: React.SetStateAction<any[]>) => {
    setFormData(prev => ({ ...prev, education: typeof action === 'function' ? action(prev.education) : action }));
  };
  const setWorkHistory = (action: React.SetStateAction<any[]>) => {
    setFormData(prev => ({ ...prev, workHistory: typeof action === 'function' ? action(prev.workHistory) : action }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`/api/employees/${employee._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({ title: "Success", description: "Employee details updated." });
        router.push(`/employees/${employee._id}`);
        router.refresh();
      } else {
        const data = await response.json();
        toast({ title: "Error", description: data.message, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "An Error Occurred", variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Edit Employee</CardTitle>
        <CardDescription>Update the details for {employee.fullName}.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-2"><Label htmlFor="fullName">Full Name</Label><Input id="fullName" name="fullName" required value={formData.fullName} onChange={handleChange} /></div>
          <div className="grid gap-2"><Label htmlFor="designation">Designation</Label><Input id="designation" name="designation" required value={formData.designation} onChange={handleChange} /></div>
          <div className="grid gap-2"><Label htmlFor="department">Department</Label><Input id="department" name="department" required value={formData.department} onChange={handleChange} /></div>
          <div className="grid gap-2"><Label htmlFor="dateOfJoining">Joining Date</Label><Input id="dateOfJoining" name="dateOfJoining" type="date" required value={formData.dateOfJoining} onChange={handleChange} /></div>
           <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2"><Label htmlFor="workType">Work Type</Label><Select name="workType" value={formData.workType} onValueChange={(value) => handleSelectChange('workType', value)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Full-time">Full-time</SelectItem><SelectItem value="Contract">Contract</SelectItem><SelectItem value="Intern">Intern</SelectItem></SelectContent></Select></div>
              <div className="grid gap-2"><Label htmlFor="status">Status</Label><Select name="status" value={formData.status} onValueChange={(value) => handleSelectChange('status', value)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Active">Active</SelectItem><SelectItem value="Inactive">Inactive</SelectItem></SelectContent></Select></div>
          </div>
          <Separator />
          <div className="grid gap-2"><Label htmlFor="skills">Skills</Label><SkillsInput skills={formData.skills} setSkills={setSkills} /></div>
          <Separator />
          <EducationInput education={formData.education} setEducation={setEducation} />
          <Separator />
          <WorkHistoryInput workHistory={formData.workHistory} setWorkHistory={setWorkHistory} />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}