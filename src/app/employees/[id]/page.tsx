import { cookies } from 'next/headers';
import api from '@/lib/api';
import { Employee } from '@/types';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, User } from 'lucide-react';
import { format } from 'date-fns';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import DeleteEmployeeButton from './delete-button';

export default async function EmployeeProfilePage({ params }: { params: { id: string } }) {
  const cookieStore = cookies() as any; // ✅ Safe here
  const token = await cookies().get('jwt_token')?.value;

  if (!token) {
    notFound();
  }

  let employee: Employee | null = null;

  try {
    const res = await api.get(`/employees/${params.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    employee = res.data.data;
  } catch (error) {
    console.error("❌ Failed to fetch employee:", error);
    notFound(); // Optional: fail silently
  }

  if (!employee) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-4 md:gap-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Employee Profile</h1>
            <div className="flex gap-2">
              <Link href={`/employees/${employee._id}/edit`}>
                <Button variant="outline">Edit</Button>
              </Link>
              <DeleteEmployeeButton employeeId={employee._id} />
            </div>
          </div>

          <Card>
            <CardContent className="pt-6 flex flex-col md:flex-row items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={employee.avatarUrl} alt={employee.fullName} />
                <AvatarFallback>{employee.fullName.substring(0, 2).toUpperCase()}</AvatarFallback>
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

          <Tabs defaultValue="profile" className="mt-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="profile">Profile Details</TabsTrigger>
              <TabsTrigger value="financials">Salary & Financials</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Job Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2 text-muted-foreground" />
                    <span>Status: {employee.status}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                    <span>Date of Joining: {format(new Date(employee.dateOfJoining), 'MMMM d, yyyy')}</span>
                  </div>
                </CardContent>
              </Card>

              {employee.skills?.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {employee.skills.map(skill => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              )}

              {employee.workHistory?.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Work History</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {employee.workHistory.map((job, index) => (
                      <div key={index}>
                        <p className="font-semibold">
                          {job.jobTitle} at {job.company}
                        </p>
                        <p className="text-sm text-muted-foreground">{job.duration}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {employee.education?.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Education</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {employee.education.map((edu, index) => (
                      <div key={index}>
                        <p className="font-semibold">{edu.degree}</p>
                        <p className="text-sm text-muted-foreground">
                          {edu.institution}, {edu.year}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="financials" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Salary & Bank Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Financial details will be connected next.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
