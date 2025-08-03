import { cookies } from 'next/headers';
import api from '@/lib/api';
import { Employee } from '@/types';
import { notFound } from 'next/navigation';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import EditEmployeeForm from './edit-form';

async function fetchEmployeeById(id: string): Promise<Employee | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('jwt_token')?.value;
  if (!token) return null;
  try {
    const res = await api.get(`/employees/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    return res.data.data;
  } catch (error) {
    return null;
  }
}

export default async function EditEmployeePage(props: { params: { id: string }}) {
  const { params } = await props;
  const employee = await fetchEmployeeById(params.id);

  if (!employee) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 sm:px-6">
          <EditEmployeeForm employee={employee} />
        </main>
      </div>
    </div>
  );
}