"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { useSidebar } from "@/context/SidebarProvider";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <div
        className={cn(
          "flex min-h-screen flex-col transition-all duration-300",
          isCollapsed ? "lg:pl-[72px]" : "lg:pl-64"
        )}
      >
        {children}
      </div>
    </div>
  );
}
