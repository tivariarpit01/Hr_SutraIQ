import { getLeaveRequests } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle } from 'lucide-react';
import { format } from 'date-fns';
import { LeaveRequestForm } from '@/components/leave/leave-request-form';
import { SidebarProvider } from '@/components/ui/sidebar';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';

export default function LeavePage() {
  const leaveRequests = getLeaveRequests();

  const getBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100/80';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100/80';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100/80';
      default:
        return 'secondary';
    }
  };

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
                        <CardTitle>Attendance & Leave</CardTitle>
                        <CardDescription>Track and manage all employee leave requests and attendance.</CardDescription>
                    </div>
                    <LeaveRequestForm>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Request Leave
                        </Button>
                    </LeaveRequestForm>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead className="hidden md:table-cell">Type</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaveRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.employeeName}</TableCell>
                        <TableCell>
                          {format(new Date(request.startDate), 'MMM d, yyyy')} - {format(new Date(request.endDate), 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{request.leaveType}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{request.reason}</TableCell>
                        <TableCell>
                          <Badge className={getBadgeVariant(request.status)}>
                            {request.status}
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
