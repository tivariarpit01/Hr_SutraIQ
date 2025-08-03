import Link from 'next/link';
import { cookies } from 'next/headers';
import api from '@/lib/api';
import { Employee } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlusCircle } from 'lucide-react';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import { format } from 'date-fns';
// The SkillsInput import has been removed as it's not used here

async function fetchEmployees(): Promise<Employee[]> {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return [];

  try {
    const res = await api.get('/employees', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data.data || [];
    
  } catch (error) {
    console.error("Failed to fetch employees", error);
    return [];
  }
}

export default async function EmployeesPage() {
  const employees = await fetchEmployees();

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
                        <CardTitle>All Employees</CardTitle>
                        <CardDescription>Manage your team members and view their profiles.</CardDescription>
                    </div>
                    <Link href="/employees/new">
                      <Button>
                          <PlusCircle className="mr-2 h-4 w-4" />
                          Add Employee
                      </Button>
                    </Link>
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
                      <TableRow key={employee._id}>
                        <TableCell>
                          <Link href={`/employees/${employee._id}`} className="flex items-center gap-3 group">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={employee.avatarUrl} alt={employee.fullName} />
                                <AvatarFallback>{employee.fullName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="font-medium group-hover:underline">{employee.fullName}</div>
                          </Link>
                        </TableCell>
                        <TableCell>{employee.designation}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          {employee.dateOfJoining ? format(new Date(employee.dateOfJoining), 'MMM d, yyyy') : 'N/A'}
                        </TableCell>
                        <TableCell>
                          <Badge variant={employee.status === 'Active' ? 'default' : 'secondary'}>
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
  );
}