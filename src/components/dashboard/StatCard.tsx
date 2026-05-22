import { cn, formatCurrency, formatNumber } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { StatMetric } from "@/types";

interface StatCardProps {
  metric: StatMetric;
}

export function StatCard({ metric }: StatCardProps) {
  const isRevenue = metric.label.toLowerCase().includes("revenue");
  const isRate = metric.label.toLowerCase().includes("rate");

  const displayValue = isRevenue
    ? formatCurrency(metric.value)
    : isRate
      ? `${metric.value}%`
      : formatNumber(metric.value);

  const isUp = metric.trend === "up";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {metric.label}
      </p>
      <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
        {displayValue}
      </p>
      <div className="mt-3 flex items-center gap-1.5">
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium",
            isUp
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
              : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
          )}
        >
          {isUp ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {metric.change}%
        </span>
        <span className="text-xs text-slate-400">vs last month</span>
      </div>
    </div>
  );
}
