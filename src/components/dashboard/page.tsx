import { getEmployees } from '@/lib/data';
import type { Employee } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Users, Briefcase, UserX, Wallet } from 'lucide-react';

// Dusre components ko import karein
import AIInsights from './ai-insights';
import AttendanceChart from './attendance-chart';
import DepartmentHeadcountChart from './department-chart';

// Stat Cards - Bada size aur padding ke saath
function StatCard({ title, value, description, Icon }: { title: string, value: string | number, description: string, Icon: React.ElementType }) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="px-6 pb-6">
                <div className="flex items-baseline gap-x-2">
                    <p className="text-3xl font-bold tracking-tight">{value}</p>
                    <p className="text-sm text-muted-foreground whitespace-nowrap">{description}</p>
                </div>
            </CardContent>
        </Card>
    );
}

// Dashboard ka main Page Component
export default async function DashboardPage() {
    const employees: Employee[] = await getEmployees();

    return (
        <main className="flex-1 p-8"> {/* Overall space badhaya */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8"> {/* Cards ke beech ka gap badhaya */}

                {/* Left Side: Saare Stat Cards aur Charts */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8"> {/* Cards ke beech ka gap badhaya */}
                    <StatCard 
                        title="Total Employees" 
                        value={employees.length} 
                        description="+2 since last month" 
                        Icon={Users} 
                    />
                    <StatCard 
                        title="Today's Attendance" 
                        value="95%" 
                        description={`${employees.length - 1} / ${employees.length} present`}
                        Icon={Briefcase} 
                    />
                    <StatCard 
                        title="Total Payroll (Monthly)" 
                        value="$550,000" 
                        description="+1.5% from last month" 
                        Icon={Wallet} 
                    />
                    <StatCard 
                        title="Attrition Rate" 
                        value="5%" 
                        description="-1.2% from last month" 
                        Icon={UserX} 
                    />
                    
                    {/* Chart cards - zyada padding ke saath */}
                    <Card className="sm:col-span-1 flex flex-col">
                        <CardHeader className="p-6">
                            <CardTitle>Department Headcount</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 pt-0 flex-grow">
                            <DepartmentHeadcountChart />
                        </CardContent>
                    </Card>
                    <Card className="sm:col-span-1 flex flex-col">
                        <CardHeader className="p-6">
                            <CardTitle>Weekly Attendance</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 pt-0 flex-grow">
                            <AttendanceChart />
                        </CardContent>
                    </Card>
                </div>

                {/* Right Side: AI Insights Card */}
                <div className="lg:col-span-1">
                    <AIInsights employees={employees} />
                </div>
                
            </div>
        </main>
    );
}