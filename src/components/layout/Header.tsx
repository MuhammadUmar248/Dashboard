"use client";

import { useSidebar } from "@/context/SidebarProvider";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Bell, Menu, Package } from "lucide-react";

interface HeaderProps {
  title: string;
  description?: string;
}

export function Header({ title, description }: HeaderProps) {
  const { toggle, isCollapsed } = useSidebar();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 lg:hidden dark:border-slate-700 dark:text-slate-300"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h1>
          {description && (
            <p className="hidden text-sm text-slate-500 sm:block">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>
        <ThemeToggle />
        <div
          className={`hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-500 sm:flex dark:border-slate-700 ${
            isCollapsed ? "lg:ml-0" : ""
          }`}
        >
          <Package className="h-3.5 w-3.5" />
          Live Demo
        </div>
      </div>
    </header>
  );
}
