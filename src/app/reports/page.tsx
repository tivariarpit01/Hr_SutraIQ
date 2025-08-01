
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import Header from '@/components/layout/header';
import SidebarNav from '@/components/layout/sidebar-nav';
import { Download } from 'lucide-react';
import PayrollTrendsChart from '@/components/reports/payroll-trends-chart';
import HeadcountTrendsChart from '@/components/reports/headcount-trends-chart';

export default function ReportsPage() {
  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-4 md:gap-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                     <DateRangePicker />
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Reports
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Payroll Trends</CardTitle>
                        <CardDescription>Monthly payroll expenses over the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PayrollTrendsChart />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Headcount Trends</CardTitle>
                        <CardDescription>Employee joining and exit trends.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <HeadcountTrendsChart />
                    </CardContent>
                </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
