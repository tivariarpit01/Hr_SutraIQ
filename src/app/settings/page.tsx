import { cookies } from 'next/headers';
import api from '@/lib/api';
import SidebarNav from '@/components/layout/sidebar-nav';
import Header from '@/components/layout/header';
import { CompanyProfileForm } from '@/components/settings/CompanyProfileForm';
import { RolesManagement } from '@/components/settings/RolesManagement';

async function fetchCompanyProfile() {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return null;
  try {
    const res = await api.get('/settings/company', { headers: { Authorization: `Bearer ${token}` } });
    return res.data.data;
  } catch (error) {
    return null;
  }
}

async function fetchRoles() {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return [];
  try {
    const res = await api.get('/settings/roles', { headers: { Authorization: `Bearer ${token}` } });
    return res.data.data;
  } catch (error) {
    return [];
  }
}

export default async function SettingsPage() {
  const profile = await fetchCompanyProfile();
  const roles = await fetchRoles();

  return (
    <div className="flex min-h-screen w-full">
      <SidebarNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 sm:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">Settings</h1>
            <CompanyProfileForm profile={profile || { companyName: '', address: '', defaultCurrency: 'INR' }} />
            <RolesManagement roles={roles} />
          </div>
        </main>
      </div>
    </div>
  );
}