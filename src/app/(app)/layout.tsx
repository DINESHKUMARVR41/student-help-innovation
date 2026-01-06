'use client';
import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';
import { CampusAILogo } from '@/components/icons';
import { NavMenu } from '@/components/nav-menu';
import { Button } from '@/components/ui/button';
import { Bell, Search } from 'lucide-react';


export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="group-data-[side=left]:border-r"
        >
          <SidebarHeader className="p-2 h-16 flex items-center">
            <Link
              href="/"
              className="flex items-center gap-2 font-headline font-semibold text-lg"
            >
              <CampusAILogo className="size-7 text-primary" />
              <span className="group-data-[collapsible=icon]:hidden">
                CampusAI
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <NavMenu />
          </SidebarContent>
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-card px-4 shadow-sm sm:px-6">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="md:hidden" />
              <div className="hidden md:block">
                <h1 className="text-xl font-headline font-semibold text-foreground">
                  Welcome back!
                </h1>
                <p className="text-sm text-muted-foreground">
                  Here's your campus intelligence overview.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Notifications</span>
              </Button>
              <UserNav />
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-background">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
