'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, Trash2 } from 'lucide-react';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SkillsInput } from '@/components/employees/SkillsInput';
import { Separator } from '@/components/ui/separator';
import * as React from 'react';

// Define types for the form data
type EducationEntry = { degree: string; institution: string; year: number | '' };
type WorkHistoryEntry = { company: string; jobTitle: string; duration: string };

export default function AddEmployeePage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    designation: '',
    department: 'Engineering', // Set a default valid value
    workType: 'Full-time',
    status: 'Active',
    dateOfJoining: new Date().toISOString().split('T')[0],
    skills: [] as string[],
    education: [] as EducationEntry[],
    workHistory: [] as WorkHistoryEntry[],
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  
  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };
  
  const setSkills = (newSkillsAction: React.SetStateAction<string[]>) => {
    setFormData(prev => ({ ...prev, skills: typeof newSkillsAction === 'function' ? newSkillsAction(prev.skills) : newSkillsAction }));
  };
  
  // Handlers for Education and Work History...
  const handleEducationChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const newEducation = [...formData.education];
    const value = e.target.name === 'year' ? parseInt(e.target.value) || '' : e.target.value;
    newEducation[index] = { ...newEducation[index], [e.target.name]: value };
    setFormData({ ...formData, education: newEducation });
  };
  const addEducation = () => { setFormData(prev => ({ ...prev, education: [...prev.education, { degree: '', institution: '', year: '' }] })); };
  const removeEducation = (index: number) => { setFormData(prev => ({ ...prev, education: prev.education.filter((_, i) => i !== index) })); };

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      if (response.ok) {
        toast({ title: "Success", description: "New employee has been added." });
        router.push('/employees');
        router.refresh();
      } else {
        toast({ title: "Error", description: data.message, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "An Error Occurred", variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 sm:px-6">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Add New Employee</CardTitle>
              <CardDescription>Fill in the details to add a new team member.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" required value={formData.fullName} onChange={handleChange} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email Address (for login)</Label>
                    <Input id="email" type="email" required value={formData.email} onChange={handleChange} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="designation">Designation</Label>
                    <Input id="designation" required value={formData.designation} onChange={handleChange} />
                  </div>
                  {/* FIX: Changed the Department Input to a Select Dropdown */}
                  <div className="grid gap-2">
                    <Label htmlFor="department">Department</Label>
                    <Select value={formData.department} onValueChange={(value) => handleSelectChange('department', value)}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="HR">HR</SelectItem>
                            <SelectItem value="Engineering">Engineering</SelectItem>
                            <SelectItem value="Sales">Sales</SelectItem>
                            <SelectItem value="Marketing">Marketing</SelectItem>
                            <SelectItem value="Finance">Finance</SelectItem>
                            <SelectItem value="Operations">Operations</SelectItem>
                            <SelectItem value="IT Support">IT Support</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="dateOfJoining">Joining Date</Label>
                    <Input id="dateOfJoining" type="date" required value={formData.dateOfJoining} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2"><Label>Work Type</Label><Select value={formData.workType} onValueChange={(value) => handleSelectChange('workType', value)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Full-time">Full-time</SelectItem><SelectItem value="Contract">Contract</SelectItem><SelectItem value="Intern">Intern</SelectItem></SelectContent></Select></div>
                  <div className="grid gap-2"><Label>Status</Label><Select value={formData.status} onValueChange={(value) => handleSelectChange('status', value)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Active">Active</SelectItem><SelectItem value="Inactive">Inactive</SelectItem></SelectContent></Select></div>
                </div>
                <Separator />
                <div className="grid gap-2"><Label>Skills</Label><SkillsInput skills={formData.skills} setSkills={setSkills} /></div>
                <Separator />
                <div className="space-y-4">
                  <Label>Education</Label>
                  {formData.education.map((edu, index) => (
                    <div key={index} className="flex items-end gap-2">
                      <div className="grid gap-1 flex-1"><Label className="text-xs">Degree</Label><Input name="degree" value={edu.degree} onChange={(e) => handleEducationChange(index, e)} /></div>
                      <div className="grid gap-1 flex-1"><Label className="text-xs">Institution</Label><Input name="institution" value={edu.institution} onChange={(e) => handleEducationChange(index, e)} /></div>
                      <div className="grid gap-1"><Label className="text-xs">Year</Label><Input name="year" type="number" value={edu.year} onChange={(e) => handleEducationChange(index, e)} /></div>
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeEducation(index)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={addEducation}><PlusCircle className="mr-2 h-4 w-4" />Add Education</Button>
                </div>
                
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Add Employee
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}