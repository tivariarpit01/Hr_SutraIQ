import Link from 'next/link';
import { getEmployees } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlusCircle } from 'lucide-react';

export default function EmployeesPage() {
  const employees = getEmployees();

  return (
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
              <TableHead className="hidden md:table-cell">Department</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.id} className="cursor-pointer">
                <TableCell>
                    <Link href={`/employees/${employee.id}`} legacyBehavior>
                        <a className="flex items-center gap-3 group">
                            <Avatar>
                                <AvatarImage src={employee.avatarUrl} alt={employee.fullName} data-ai-hint="profile picture" />
                                <AvatarFallback>{employee.fullName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium group-hover:underline">{employee.fullName}</span>
                        </a>
                    </Link>
                </TableCell>
                <TableCell>{employee.designation}</TableCell>
                <TableCell className="hidden md:table-cell">{employee.department}</TableCell>
                <TableCell>
                  <Badge variant={employee.status === 'Active' ? 'default' : 'secondary'} className={employee.status === 'Active' ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}>
                    {employee.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
