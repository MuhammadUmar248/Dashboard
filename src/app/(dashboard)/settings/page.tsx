"use client";

import { DashboardShell } from "@/components/layout/DashboardShell";
import { useTheme } from "@/context/ThemeProvider";
import { Monitor, Moon, Sun } from "lucide-react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: "light" as const, label: "Light", icon: Sun },
    { id: "dark" as const, label: "Dark", icon: Moon },
  ];

  return (
    <DashboardShell
      title="Settings"
      description="Customize your dashboard experience"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
            <Monitor className="h-5 w-5 text-indigo-600" />
            Appearance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Theme preference is saved in localStorage using Context API.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {themes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTheme(id)}
                className={`flex items-center gap-3 rounded-lg border-2 p-4 transition ${
                  theme === id
                    ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/30"
                    : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    theme === id ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span
                  className={`text-sm font-medium ${
                    theme === id
                      ? "text-indigo-700 dark:text-indigo-300"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {label} Mode
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Profile
          </h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500">Name</label>
              <input
                readOnly
                value="Umar Shafeeq"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">Role</label>
              <input
                readOnly
                value="Frontend Developer"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">Email</label>
              <input
                readOnly
                value="umar.shafeeq@email.com"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-900 dark:bg-indigo-950/30">
          <h2 className="text-base font-semibold text-indigo-900 dark:text-indigo-200">
            Tech Stack (Interview Ready)
          </h2>
          <ul className="mt-3 space-y-1 text-sm text-indigo-800 dark:text-indigo-300">
            <li>• Next.js 16 App Router + TypeScript</li>
            <li>• React Hooks + Context API + localStorage</li>
            <li>• Tailwind CSS v4 (responsive + dark mode)</li>
            <li>• REST API routes with Fetch API</li>
            <li>• Recharts for data visualization</li>
          </ul>
        </section>
      </div>
    </DashboardShell>
  );
}
