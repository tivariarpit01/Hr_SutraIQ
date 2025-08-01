
import { getEmployees } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Download, Upload } from 'lucide-react';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import Link from 'next/link';

export default function SalaryPage() {
  const employees = getEmployees();

  const getStatusBadge = (status: 'Paid' | 'Pending' | 'Failed') => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-500 hover:bg-green-600 text-primary-foreground">Paid</Badge>;
      case 'Pending':
        return <Badge variant="secondary" className="bg-yellow-500 hover:bg-yellow-600 text-primary-foreground">Pending</Badge>;
      case 'Failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="outline">N/A</Badge>;
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-4 md:gap-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Salary & Accounts</CardTitle>
                  <CardDescription>Manage employee salaries, payments, and generate payslips.</CardDescription>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Bulk Upload
                    </Button>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                    </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead className="hidden md:table-cell">Department</TableHead>
                    <TableHead>Monthly Salary</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.filter(e => e.salary).map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={employee.avatarUrl} alt={employee.fullName} data-ai-hint="profile picture" />
                            <AvatarFallback>{employee.fullName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="font-medium">{employee.fullName}</div>
                        </div>
                      </TableCell>
                       <TableCell className="hidden md:table-cell">{employee.department}</TableCell>
                      <TableCell>${employee.salary!.monthlySalary.toLocaleString()}</TableCell>
                      <TableCell>
                        {getStatusBadge(employee.salary!.paymentStatus)}
                      </TableCell>
                       <TableCell>
                          <div className="flex gap-2">
                             <Button variant="outline" size="sm" asChild>
                               <Link href={`/employees/${employee.id}?tab=financials`}>View</Link>
                             </Button>
                            {employee.salary?.paymentStatus === 'Pending' && <Button size="sm">Pay Now</Button>}
                          </div>
                        </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
