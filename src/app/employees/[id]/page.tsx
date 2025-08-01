import { getEmployeeById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Briefcase, Calendar, GraduationCap, Grip, Landmark, Mail, Phone, User, Wallet } from 'lucide-react';
import { format } from 'date-fns';
import { SidebarProvider } from '@/components/ui/sidebar';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';

export default function EmployeeProfilePage({ params }: { params: { id: string } }) {
  const employee = getEmployeeById(params.id);

  if (!employee) {
    notFound();
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <SidebarNav />
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
           <Header />
            <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                <Card>
                <CardContent className="pt-6 flex flex-col md:flex-row items-center gap-6">
                    <Avatar className="h-24 w-24">
                    <AvatarImage src={employee.avatarUrl} alt={employee.fullName} data-ai-hint="profile picture" />
                    <AvatarFallback>{employee.fullName.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-center md:text-left">
                    <h1 className="text-2xl font-bold">{employee.fullName}</h1>
                    <p className="text-muted-foreground">{employee.designation}</p>
                    <div className="mt-2 flex items-center justify-center md:justify-start gap-2">
                        <Badge variant="outline">{employee.department}</Badge>
                        <Badge>{employee.workType}</Badge>
                    </div>
                    </div>
                </CardContent>
                </Card>

                <Tabs defaultValue="profile">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="profile">Profile Details</TabsTrigger>
                    <TabsTrigger value="financials">Salary & Financials</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="mt-4">
                    <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                        <CardHeader><CardTitle>Job Details</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center"><Briefcase className="w-4 h-4 mr-2 text-muted-foreground" /> <span>Reporting Manager: {employee.reportingManager}</span></div>
                            <div className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-muted-foreground" /> <span>Date of Joining: {format(new Date(employee.dateOfJoining), 'MMMM d, yyyy')}</span></div>
                        </CardContent>
                        </Card>
                        <Card>
                        <CardHeader><CardTitle>Skills & Expertise</CardTitle></CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                            {employee.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                        </CardContent>
                        </Card>
                    </div>

                    <div className="lg:col-span-1 space-y-6">
                        <Card>
                        <CardHeader><CardTitle>Work History</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            {employee.workHistory.map((job, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="flex flex-col items-center">
                                        <div className="h-4 w-4 rounded-full bg-primary"></div>
                                        {index < employee.workHistory.length - 1 && <div className="w-px h-full bg-border"></div>}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{job.role}</p>
                                        <p className="text-sm text-muted-foreground">{job.team}</p>
                                        <p className="text-xs text-muted-foreground">{format(new Date(job.startDate), 'MMM yyyy')} - {job.endDate ? format(new Date(job.endDate), 'MMM yyyy') : 'Present'}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                        </Card>
                        <Card>
                        <CardHeader><CardTitle>Education</CardTitle></CardHeader>
                        <CardContent className="space-y-2">
                            {employee.education.map((edu, i) => (
                                <div key={i}>
                                    <p className="font-semibold">{edu.degree}</p>
                                    <p className="text-sm text-muted-foreground">{edu.institution}, {edu.year}</p>
                                </div>
                            ))}
                        </CardContent>
                        </Card>
                    </div>
                    </div>
                </TabsContent>

                <TabsContent value="financials" className="mt-4">
                    <Card>
                    <CardHeader><CardTitle>Salary & Bank Information</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center"><Wallet className="w-4 h-4 mr-2 text-muted-foreground" /> <span>Monthly Salary: <strong>${employee.salary?.monthlySalary.toLocaleString()}</strong></span></div>
                        <div className="flex items-center"><Grip className="w-4 h-4 mr-2 text-muted-foreground" /> <span>Payment Status: <Badge variant={employee.salary?.paymentStatus === 'Paid' ? 'default' : 'destructive'} className={employee.salary?.paymentStatus === 'Paid' ? 'bg-green-500 hover:bg-green-600' : ''}>{employee.salary?.paymentStatus}</Badge></span></div>
                        <div className="pt-4">
                        <h4 className="font-semibold mb-2">Bank Details</h4>
                        {employee.salary?.bankDetails?.accountNo && <div className="flex items-center"><Landmark className="w-4 h-4 mr-2 text-muted-foreground" /> <span>Account No: {employee.salary.bankDetails.accountNo}</span></div>}
                        {employee.salary?.bankDetails?.ifsc && <div className="flex items-center"><Briefcase className="w-4 h-4 mr-2 text-muted-foreground" /> <span>IFSC: {employee.salary.bankDetails.ifsc}</span></div>}
                        {employee.salary?.bankDetails?.upi && <div className="flex items-center"><Mail className="w-4 h-4 mr-2 text-muted-foreground" /> <span>UPI: {employee.salary.bankDetails.upi}</span></div>}
                        </div>
                    </CardContent>
                    </Card>
                </TabsContent>
                </Tabs>
            </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
