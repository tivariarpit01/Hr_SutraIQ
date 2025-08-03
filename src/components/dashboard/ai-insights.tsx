'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { BrainCircuit, Lightbulb, Loader2 } from 'lucide-react';
import { getWorkflowSuggestionsAction } from '@/app/actions';
import type { Employee } from '@/types';
import type { WorkflowSuggestionsOutput } from '@/ai/flows/workflow-suggestions';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';

const appModules = [
  { id: 'pm', label: 'Project Management' },
  { id: 'crm', label: 'CRM' },
  { id: 'repo', label: 'Code Repository' },
  { id: 'comm', label: 'Communication Tool' },
  { id: 'hris', label: 'HRIS' },
];

export default function AIInsights({ employees }: { employees: Employee[] }) {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [usedModules, setUsedModules] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<WorkflowSuggestionsOutput | null>(null);
  const { toast } = useToast();

  const handleModuleChange = (moduleId: string) => {
    setUsedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleSubmit = async () => {
    if (!selectedEmployee) {
      toast({ title: 'Error', description: 'Please select an employee.', variant: 'destructive' });
      return;
    }
    if (usedModules.length === 0) {
        toast({ title: 'Error', description: 'Please select at least one app module.', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setSuggestions(null);

    const response = await getWorkflowSuggestionsAction({
      employeeId: selectedEmployee,
      appModulesUsed: usedModules,
    });

    setIsLoading(false);

    if (response.success && response.data) {
      setSuggestions(response.data);
    } else {
      toast({ title: 'AI Error', description: response.error, variant: 'destructive' });
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
            <BrainCircuit className="h-6 w-6 text-primary" />
            <CardTitle>Intelligent Insights</CardTitle>
        </div>
        <CardDescription>AI-powered workflow suggestions to improve productivity.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="employee-select">Select Employee</Label>
            <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
              <SelectTrigger id="employee-select">
                <SelectValue placeholder="Select an employee..." />
              </SelectTrigger>
              <SelectContent>
                {employees.map((emp) => (
                  // FIX: Use emp._id instead of emp.id
                  <SelectItem key={emp._id} value={emp._id}>{emp.fullName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>App Modules Used</Label>
            <div className="grid grid-cols-2 gap-2 pt-2">
              {appModules.map((mod) => (
                <div key={mod.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={mod.id}
                    checked={usedModules.includes(mod.id)}
                    onCheckedChange={() => handleModuleChange(mod.id)}
                  />
                  <label htmlFor={mod.id} className="text-sm font-medium leading-none">
                    {mod.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1 rounded-lg border border-dashed bg-secondary p-4 flex flex-col justify-center">
          
          {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/6" />
              </div>
          ) : suggestions ? (
              <div>
                <h3 className="text-lg font-semibold mb-2">Suggestions</h3>
                <ul className="space-y-2">
                {suggestions.suggestions.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                    <Lightbulb className="h-4 w-4 mt-0.5 shrink-0 text-yellow-400" />
                    <span>{s}</span>
                    </li>
                ))}
                </ul>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
                <p>Suggestions will appear here once you run the analysis.</p>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSubmit} disabled={isLoading} className="w-full">
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Generate Insights
        </Button>
      </CardFooter>
    </Card>
  );
}