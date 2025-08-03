import { cookies } from 'next/headers';
import api from '@/lib/api';
import { Employee } from '@/types';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, DollarSign, TrendingUp } from 'lucide-react';
import DepartmentHeadcountChart from '@/components/dashboard/department-chart';
import AttendanceChart from '@/components/dashboard/attendance-chart';
import AIInsights from '@/components/dashboard/ai-insights';

export const dynamic = 'force-dynamic';

async function getDashboardData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('jwt_token')?.value;
  if (!token) {
    return { employees: [], payrollData: [], headcountData: [], attendance: { present: 0, total: 0 } };
  }

  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  try {
    const [employeeRes, payrollRes, headcountRes, attendanceRes,weeklyAttendanceRes] = await Promise.all([
      api.get('/employees', authHeader),
      api.get('/reports/payroll', authHeader),
      api.get('/reports/department-headcount', authHeader), // Using the correct department report
      api.get('/reports/attendance-summary', authHeader),
      api.get('/reports/weekly-attendance', authHeader)
    ]);

    return {
      employees: employeeRes.data.data || [],
      payrollData: payrollRes.data.data || [],
      headcountData: headcountRes.data.data || [], // Note: this is now department data
      attendance: attendanceRes.data.data || { present: 0, total: 0 },
      weeklyAttendanceData: weeklyAttendanceRes.data.data || [],
    };
  } catch (error) {
    console.error("Failed to fetch dashboard data:", error);
    return { employees: [], payrollData: [], headcountData: [], attendance: { present: 0, total: 0 } };
  }
}

export default async function DashboardPage() {
  // FIX: Add 'attendance' to the destructuring here
  const { employees, payrollData, headcountData, attendance,weeklyAttendanceData } = await getDashboardData();
  
  const totalEmployees = employees.length;
  const latestPayroll = payrollData.length > 0 ? payrollData[payrollData.length - 1].totalPayroll : 0;
  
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
                    <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{totalEmployees}</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Today's Attendance</CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{attendance.present} / {attendance.total}</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Payroll (Monthly)</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{latestPayroll.toLocaleString()}</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Attrition Rate</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{attritionRate}%</div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle>Department Headcount</CardTitle></CardHeader>
                  <CardContent className="pl-2">
                    <DepartmentHeadcountChart data={headcountData} />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle>Weekly Attendance</CardTitle></CardHeader>
                  <CardContent className="pl-2">
                    <AttendanceChart data={weeklyAttendanceData}/>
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