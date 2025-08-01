import Link from 'next/link';
import { getEmployees } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlusCircle } from 'lucide-react';
import { SidebarProvider } from '@/components/ui/sidebar';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import { format } from 'date-fns';

export default function EmployeesPage() {
  const employees = getEmployees();

  return (
     <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <SidebarNav />
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <Header />
           <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>All Employees</CardTitle>
                        <CardDescription>Manage your team members and view their profiles.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Employee
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Designation</TableHead>
                      <TableHead className="hidden md:table-cell">Joining Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <Link href={`/employees/${employee.id}`} className="flex items-center gap-3 group">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={employee.avatarUrl} alt={employee.fullName} data-ai-hint="profile picture" />
                                <AvatarFallback>{employee.fullName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="font-medium group-hover:underline">{employee.fullName}</div>
                          </Link>
                        </TableCell>
                        <TableCell>{employee.designation}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          {format(new Date(employee.dateOfJoining), 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell>
                          <Badge variant={employee.status === 'Active' ? 'default' : 'secondary'} className={employee.status === 'Active' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-gray-100 text-gray-800 border-gray-200'}>
                            {employee.status}
                          </Badge>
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
    </SidebarProvider>
  );
}
