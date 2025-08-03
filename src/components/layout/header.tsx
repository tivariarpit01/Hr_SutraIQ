'use client';

import { useState } from 'react'; // 1. Import useState
import { usePathname, useRouter } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Menu, Mountain, Users, Calendar, Search, Bell, Wallet, BarChart, Settings, LayoutDashboard, PanelLeft, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useSidebar } from '../ui/sidebar';
import { Input } from '../ui/input';

// 2. Define the Notification type
type Notification = {
  _id: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'Dashboard';
  if (pathname.startsWith('/employees')) return 'Employees';
  if (pathname.startsWith('/leave')) return 'Attendance';
  if (pathname.startsWith('/salary')) return 'Salary & Accounts';
  if (pathname.startsWith('/reports')) return 'Reports';
  return 'SutraHQ';
}

export default function Header() {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);
  const { toggleSidebar } = useSidebar();
  const router = useRouter();
  
  // 3. Add state for notifications
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  // 4. Add function to fetch notifications
  const fetchNotifications = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/notifications');
      const data = await response.json();
      if (response.ok) {
        setNotifications(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch notifications");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <Sheet>
            <SheetTrigger asChild>
                <Button size="icon" variant="outline" className="sm:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
                {/* ... mobile nav links ... */}
            </SheetContent>
        </Sheet>

        <Button
          variant="outline"
          size="icon"
          className="hidden h-8 w-8 sm:flex"
          onClick={toggleSidebar}
        >
          <PanelLeft className="h-4 w-4" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      <div className="flex-1">
        <h1 className="text-xl font-semibold md:text-2xl">{pageTitle}</h1>
      </div>
      <div className="relative flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
        />
      </div>
      
      {/* 5. Connect the notifications dropdown */}
      <DropdownMenu onOpenChange={(open) => { if(open) fetchNotifications() }}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {isLoading ? (
                <DropdownMenuItem>Loading...</DropdownMenuItem>
            ) : notifications.length > 0 ? (
                notifications.map(notif => (
                    <DropdownMenuItem key={notif._id} className="flex flex-col items-start">
                        <p className="text-sm font-medium">{notif.message}</p>
                        <p className="text-xs text-muted-foreground">{new Date(notif.createdAt).toLocaleString()}</p>
                    </DropdownMenuItem>
                ))
            ) : (
                <DropdownMenuItem>No new notifications</DropdownMenuItem>
            )}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
            <Avatar>
              <AvatarImage src="https://placehold.co/100x100.png" alt="@shadcn" />
              <AvatarFallback>DP</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <Link href="/settings"><DropdownMenuItem>Settings</DropdownMenuItem></Link>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}