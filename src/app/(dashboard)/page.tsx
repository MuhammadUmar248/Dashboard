"use client";

import { CategoryChart } from "@/components/dashboard/CategoryChart";
import { RecentOrders } from "@/components/dashboard/RecentOrders";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useFetch } from "@/hooks/useFetch";
import type { DashboardStats, Order, RevenuePoint, CategorySale } from "@/types";

interface RevenueResponse {
  revenue: RevenuePoint[];
  categories: CategorySale[];
}

interface OrdersResponse {
  orders: Order[];
  total: number;
}

export default function DashboardPage() {
  const { data: stats, loading: statsLoading, error: statsError } =
    useFetch<DashboardStats>("/api/stats");
  const { data: revenue, loading: revenueLoading } =
    useFetch<RevenueResponse>("/api/revenue");
  const { data: ordersData, loading: ordersLoading } =
    useFetch<OrdersResponse>("/api/orders");

  const loading = statsLoading || revenueLoading || ordersLoading;

  return (
    <DashboardShell
      title="Dashboard"
      description="Overview of your e-commerce store performance"
    >
      {loading && <LoadingSpinner />}

      {statsError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
          Failed to load dashboard: {statsError}
        </div>
      )}

      {!loading && stats && revenue && ordersData && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.metrics.map((metric) => (
              <StatCard key={metric.label} metric={metric} />
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2 dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
                Revenue Overview
              </h2>
              <RevenueChart data={revenue.revenue} />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
                Sales by Category
              </h2>
              <CategoryChart data={revenue.categories} />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
              Recent Orders
            </h2>
            <RecentOrders orders={ordersData.orders} />
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
