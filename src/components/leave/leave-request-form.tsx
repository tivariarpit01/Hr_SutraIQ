'use client';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"
import { Textarea } from "../ui/textarea"
import { useToast } from "@/hooks/use-toast"

export function LeaveRequestForm({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real app, you'd handle form submission here.
    // For this example, we'll just show a success toast.
    toast({
        title: "Leave Request Submitted",
        description: "Your request has been sent for approval.",
    });
    // Here you would typically also close the dialog.
    // This requires controlling the dialog's open state.
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
            <DialogHeader>
            <DialogTitle>New Leave Request</DialogTitle>
            <DialogDescription>
                Fill out the details below to request time off.
            </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
            <div className="grid gap-2">
                <Label>Leave Type</Label>
                <RadioGroup defaultValue="casual" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="paid" id="paid" />
                        <Label htmlFor="paid">Paid</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="casual" id="casual" />
                        <Label htmlFor="casual">Casual</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <RadioGroupItem value="sick" id="sick" />
                        <Label htmlFor="sick">Sick</Label>
                    </div>
                </RadioGroup>
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div className="grid gap-2">
                    <Label htmlFor="start-date">Start Date</Label>
                    <Input id="start-date" type="date" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="end-date">End Date</Label>
                    <Input id="end-date" type="date" />
                </div>
            </div>
             <div className="grid gap-2">
                    <Label htmlFor="reason">Reason</Label>
                    <Textarea id="reason" placeholder="Please provide a brief reason for your leave..." />
                </div>
            </div>
            <DialogFooter>
            <Button type="submit">Submit Request</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
