import { cookies } from 'next/headers';
import api from '@/lib/api';
import { Employee, Salary } from '@/types'; 
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SalaryTable } from '@/components/salary/SalaryTable'; // Import the new client component

type SalaryWithEmployee = Salary & {
  employeeId: Employee;
};

async function fetchAllSalaries(): Promise<SalaryWithEmployee[]> {
  const cookieStore = await cookies();
  const token = cookieStore.get('jwt_token')?.value;
  if (!token) return [];

  try {
    const res = await api.get('/salaries', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data.data || [];
  } catch (error) {
    console.error("Failed to fetch salaries", error);
    return [];
  }
}

export default async function SalaryPage() {
  const salaries = await fetchAllSalaries();

  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-4 md:gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Salary Management</CardTitle>
              <CardDescription>View and manage employee salaries and payment history.</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Pass the server-fetched data to the client component */}
              <SalaryTable salaries={salaries} />
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}