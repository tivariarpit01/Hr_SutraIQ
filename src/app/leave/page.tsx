import { cookies } from 'next/headers';
import api from '@/lib/api';
import { LeaveRequest } from '@/types'; 
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { LeaveActions } from '@/components/leave/LeaveActions';
import Link from 'next/link'; // 1. Import Link
import { Button } from '@/components/ui/button'; // 2. Import Button
import { PlusCircle } from 'lucide-react'; // 3. Import an icon

async function fetchAllLeaveRequests(): Promise<LeaveRequest[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get('jwt_token')?.value;
  if (!token) return [];

  try {
    const res = await api.get('/leave-requests', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data.data || [];
  } catch (error) {
    console.error("Failed to fetch leave requests", error);
    return [];
  }
}

export default async function LeavePage() {
  const requests = await fetchAllLeaveRequests();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Approved': return 'default';
      case 'Rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-4 md:gap-8">
          <Card>
            {/* 4. Update the CardHeader to include the button */}
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Leave Management</CardTitle>
                  <CardDescription>Review and approve employee leave requests.</CardDescription>
                </div>
                <Link href="/leave/new">
                  <Button>
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Apply for Leave
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.map((request) => (
                    <TableRow key={request._id}>
                      <TableCell>{request.employeeId?.fullName || request.employeeName || 'N/A'}</TableCell>
                      <TableCell>
                        {format(new Date(request.startDate), 'MMM d, yyyy')} - {format(new Date(request.endDate), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>{request.leaveType}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(request.status)}>{request.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <LeaveActions request={request} />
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