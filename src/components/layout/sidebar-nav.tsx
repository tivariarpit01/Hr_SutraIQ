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
import { LayoutDashboard, Users, Calendar, Settings, LifeBuoy, LogOut, Mountain, Wallet, BarChart, ChevronDown } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const SidebarNav = () => {
  const pathname = usePathname();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const menuItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/employees', label: 'Employees', icon: Users },
    { href: '/leave', label: 'Attendance', icon: Calendar },
    { href: '/salary', label: 'Salary & Accounts', icon: Wallet },
    { href: '/reports', label: 'Reports', icon: BarChart },
  ];
  
  // Helper to check if a settings-related path is active
  const isSettingsActive = pathname.startsWith('/settings') || pathname === '/help';

  return (
    <Sidebar>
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
    <Collapsible open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            tooltip={{ children: 'Settings', side: 'right' }}
            className="w-full justify-between"
            isActive={isSettingsActive}
          >
            <div className="flex items-center gap-2">
              <Settings className="size-5" />
              <span>Settings</span>
            </div>
            <ChevronDown className={cn("size-4 transition-transform", isSettingsOpen && "rotate-180")} />
          </SidebarMenuButton>
        </CollapsibleTrigger>
      </SidebarMenuItem>
      
      <CollapsibleContent>
        <SidebarMenu className="pl-6 pt-1">
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              tooltip={{ children: 'Help', side: 'right' }}
              // variant="ghost"  <-- YEH LINE HATA DEIN
              size="sm"
              isActive={pathname === '/help'}
            >
              <Link href="/help">
                <LifeBuoy className="size-5" />
                <span>Help</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{ children: 'Logout', side: 'right' }}
              // variant="ghost"  <-- YEH LINE BHI HATA DEIN
              size="sm"
              onClick={() => console.log('Logout clicked!')}
            >
              <LogOut className="size-5" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </CollapsibleContent>
    </Collapsible>
  </SidebarMenu>
</SidebarFooter>    
    </Sidebar>
  );
};

export default SidebarNav;