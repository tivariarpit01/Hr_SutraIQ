'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { LayoutDashboard, Users, Calendar, Settings, LifeBuoy, LogOut, Mountain, Wallet, BarChart } from 'lucide-react';

const SidebarNav = () => {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/employees', label: 'Employees', icon: Users },
    { href: '/leave', label: 'Attendance', icon: Calendar },
    { href: '/salary', label: 'Salary & Accounts', icon: Wallet },
    { href: '/reports', label: 'Reports', icon: BarChart },
  ];
  
  return (
    <Sidebar side="left" variant="sidebar" collapsible="icon" className="group/sidebar hidden peer-data-[variant=inset]:rounded-xl md:flex data-[state=collapsed]:hidden sm:data-[state=collapsed]:flex">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-primary group-data-[collapsible=icon]:hidden">SutraHQ</span>
        </Link>
      </SidebarHeader>

      <SidebarMenu className="flex-1">
        {menuItems.map(({ href, label, icon: Icon }) => (
          <SidebarMenuItem key={href}>
             <SidebarMenuButton
                asChild
                isActive={pathname === href}
                tooltip={{ children: label, side: 'right' }}
              >
              <Link href={href}>
                <Icon className="size-5" />
                <span>{label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>

      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                 <SidebarMenuButton tooltip={{ children: 'Settings', side: 'right' }}>
                    <Settings className="size-5" />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                 <SidebarMenuButton tooltip={{ children: 'Help', side: 'right' }}>
                    <LifeBuoy className="size-5" />
                    <span>Help</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: 'Logout', side: 'right' }}>
                    <LogOut className="size-5" />
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default SidebarNav;
