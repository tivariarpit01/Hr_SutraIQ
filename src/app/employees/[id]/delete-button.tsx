'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash } from 'lucide-react';

export default function DeleteEmployeeButton({ employeeId }: { employeeId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    
    setIsLoading(true);
    try {
      const response = await fetch(`/api/employees/${employeeId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        toast({ title: "Success", description: "Employee deleted." });
        router.push('/employees');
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
    <Button variant="destructive" onClick={handleDelete} disabled={isLoading}>
      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash className="mr-2 h-4 w-4" />}
      Delete
    </Button>
  );
}