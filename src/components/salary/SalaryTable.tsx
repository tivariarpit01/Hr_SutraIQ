'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Employee, Salary } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Loader2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { EditSalaryModal } from '@/components/salary/EditSalaryModal';
import { useToast } from '@/hooks/use-toast';

type SalaryWithEmployee = Salary & {
  employeeId: Employee;
};

interface SalaryTableProps {
  salaries: SalaryWithEmployee[];
}

export function SalaryTable({ salaries }: SalaryTableProps) {
  const [isLoading, setIsLoading] = useState<string | null>(null); // Track loading state by employee ID
  const router = useRouter();
  const { toast } = useToast();

  const handlePay = async (employeeId: string) => {
    setIsLoading(employeeId);
    try {
      const response = await fetch('/api/salaries/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId }),
      });

      const data = await response.json();
      if (response.ok) {
        toast({ title: "Success", description: "Payment processed successfully." });
        router.refresh(); // Refresh data on the page
      } else {
        toast({ title: "Error", description: data.message, variant: 'destructive' });
      }
    } catch (error) {
      toast({ title: "An Error Occurred", variant: 'destructive' });
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Employee</TableHead>
          <TableHead>Monthly Salary</TableHead>
          <TableHead className="hidden md:table-cell">Bank Account No.</TableHead>
          <TableHead><span className="sr-only">Actions</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {salaries.map((salary) => (
          <TableRow key={salary.employeeId._id}>
            <TableCell className="font-medium">
              {salary.employeeId.fullName}
            </TableCell>
            <TableCell>
              ₹{salary.monthlySalary.toLocaleString()}
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {salary.bankDetails?.accountNumber || 'N/A'}
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    {isLoading === salary.employeeId._id ? <Loader2 className="h-4 w-4 animate-spin" /> : <MoreHorizontal className="h-4 w-4" />}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <EditSalaryModal salary={salary}>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                      Edit Salary
                    </DropdownMenuItem>
                  </EditSalaryModal>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => handlePay(salary.employeeId._id)}>
                    Pay (August 2025)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}