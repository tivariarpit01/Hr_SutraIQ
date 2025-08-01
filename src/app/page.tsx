
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, DollarSign, TrendingUp } from 'lucide-react';
import DepartmentHeadcountChart from '@/components/dashboard/department-chart';
import AttendanceChart from '@/components/dashboard/attendance-chart';
import AIInsights from '@/components/dashboard/ai-insights';
import { getEmployees } from '@/lib/data';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';

export default function DashboardPage() {
  const employees = getEmployees();
  const totalPayroll = employees.reduce((sum, emp) => sum + (emp.salary?.monthlySalary || 0), 0);
  const presentToday = 4; // Mock data
  const attritionRate = 5; // Mock data

  return (
      <div className="flex min-h-screen w-full">
        <SidebarNav />
        <div className="flex flex-1 flex-col">
           <Header />
           <main className="flex-1 grid items-start gap-4 p-4 sm:px-6 sm:py-4 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
             <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
               <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                 <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total Employees
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                      <div className="text-2xl font-bold">{employees.length}</div>
                      <p className="text-xs text-muted-foreground">+2 since last month</p>
                    </div>
                  </CardContent>
                 </Card>
                 <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Today's Attendance
                    </CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                     <div className="flex items-baseline gap-2">
                        <div className="text-2xl font-bold">{presentToday} / {employees.length}</div>
                        <p className="text-xs text-muted-foreground">95% present</p>
                    </div>
                  </CardContent>
                 </Card>
                 <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Total Payroll (Monthly)
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-2">
                        <div className="text-2xl font-bold">${totalPayroll.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">+5.2% from last month</p>
                    </div>
                  </CardContent>
                 </Card>
                 <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Attrition Rate
                    </CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                     <div className="flex items-baseline gap-2">
                        <div className="text-2xl font-bold">{attritionRate}%</div>
                        <p className="text-xs text-muted-foreground">-1.2% from last month</p>
                    </div>
                  </CardContent>
                 </Card>
               </div>
               <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                 <Card className="xl:col-span-1">
                  <CardHeader>
                    <CardTitle>Department Headcount</CardTitle>
                  </CardHeader>
                  <CardContent className="pl-2">
                    <DepartmentHeadcountChart />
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
             </div>
             <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-1">
               <AIInsights employees={employees} />
             </div>
           </main>
        </div>
      </div>
  );
}
