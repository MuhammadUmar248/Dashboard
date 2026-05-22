"use client";

import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Order } from "@/types";

interface RecentOrdersProps {
  orders: Order[];
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  const recent = orders.slice(0, 5);

  return (
    <div className="divide-y divide-slate-100 dark:divide-slate-800">
      {recent.map((order) => (
        <div
          key={order.id}
          className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
              {order.product}
            </p>
            <p className="truncate text-xs text-slate-500">
              {order.customer} · {formatDate(order.date)}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {formatCurrency(order.amount)}
            </span>
            <Badge label={order.status} variant={order.status} />
          </div>
        </div>
      ))}
    </div>
  );
}
