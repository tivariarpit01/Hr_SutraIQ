'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Check, X } from 'lucide-react';
import { LeaveRequest } from '@/types';

export function LeaveActions({ request }: { request: LeaveRequest }) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleUpdateStatus = async (status: 'Approved' | 'Rejected') => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/leave-requests/${request._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        toast({ title: "Success", description: `Leave request has been ${status.toLowerCase()}.` });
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

  if (request.status !== 'Pending') {
    return null; // Don't show buttons if already actioned
  }

  return (
    <div className="flex gap-2">
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <>
          <Button variant="outline" size="sm" onClick={() => handleUpdateStatus('Approved')}>
            <Check className="h-4 w-4 mr-2" />
            Approve
          </Button>
          <Button variant="destructive" size="sm" onClick={() => handleUpdateStatus('Rejected')}>
            <X className="h-4 w-4 mr-2" />
            Reject
          </Button>
        </>
      )}
    </div>
  );
}