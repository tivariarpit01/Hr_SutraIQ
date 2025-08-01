import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, CalendarDays, DollarSign, Users } from 'lucide-react';
import TeamChart from '@/components/dashboard/team-chart';
import AttendanceChart from '@/components/dashboard/attendance-chart';
import AIInsights from '@/components/dashboard/ai-insights';
import { getEmployees } from '@/lib/data';
import { SidebarProvider } from '@/components/ui/sidebar';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';

export default function DashboardPage() {
  const employees = getEmployees();
  const totalPayroll = employees.reduce((sum, emp) => sum + (emp.salary?.monthlySalary || 0), 0);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <SidebarNav />
        <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:pl-72">
          <Header />
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Employees</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{employees.length}</div>
                  <p className="text-xs text-muted-foreground">+2 since last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Payroll (Monthly)</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${totalPayroll.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+5.2% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">On Leave Today</CardTitle>
                  <CalendarDays className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">2 sick, 1 casual</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">New Hires (This Month)</CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+2</div>
                  <p className="text-xs text-muted-foreground">1 Engineer, 1 Designer</p>
                </CardContent>
              </Card>
            </div>
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="xl:col-span-2 grid gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Team Growth</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <TeamChart />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Weekly Attendance</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <AttendanceChart />
                    </CardContent>
                  </Card>
              </div>
              <div className="xl:col-span-1">
                  <AIInsights employees={employees} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
