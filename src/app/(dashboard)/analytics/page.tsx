"use client";

import { CategoryChart } from "@/components/dashboard/CategoryChart";
import { OrdersBarChart } from "@/components/dashboard/OrdersBarChart";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useFetch } from "@/hooks/useFetch";
import type { CategorySale, RevenuePoint } from "@/types";

interface RevenueResponse {
  revenue: RevenuePoint[];
  categories: CategorySale[];
}

export default function AnalyticsPage() {
  const { data, loading, error } = useFetch<RevenueResponse>("/api/revenue");

  return (
    <DashboardShell
      title="Analytics"
      description="Detailed charts and sales insights"
    >
      {loading && <LoadingSpinner />}
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
      {data && (
        <div className="grid gap-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
              Monthly Revenue Trend
            </h2>
            <RevenueChart data={data.revenue} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
                Orders per Month
              </h2>
              <OrdersBarChart data={data.revenue} />
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
                Category Distribution
              </h2>
              <CategoryChart data={data.categories} />
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
