import { getLeaveRequests } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle } from 'lucide-react';
import { format } from 'date-fns';
import { LeaveRequestForm } from '@/components/leave/leave-request-form';

export default function LeavePage() {
  const leaveRequests = getLeaveRequests();

  const getBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
    switch (status) {
      case 'Approved':
        return 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30';
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30 hover:bg-yellow-500/30';
      case 'Rejected':
        return 'bg-red-500/20 text-red-700 border-red-500/30 hover:bg-red-500/30';
      default:
        return 'secondary';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Leave Requests</CardTitle>
                <CardDescription>Track and manage all employee leave requests.</CardDescription>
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
              <TableHead className="hidden lg:table-cell">Reason</TableHead>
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
                <TableCell className="hidden lg:table-cell max-w-xs truncate">{request.reason}</TableCell>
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
  );
}
