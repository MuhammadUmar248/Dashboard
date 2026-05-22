"use client";

import { useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { DataTable } from "@/components/ui/DataTable";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { SearchInput } from "@/components/ui/SearchInput";
import { useApiQuery } from "@/hooks/useApiQuery";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Order } from "@/types";

interface OrdersResponse {
  orders: Order[];
  total: number;
}

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const url = useMemo(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (status !== "all") params.set("status", status);
    const query = params.toString();
    return `/api/orders${query ? `?${query}` : ""}`;
  }, [search, status]);

  const { data, loading, error } = useApiQuery<OrdersResponse>(url);

  const columns = [
    { key: "id", label: "Order ID", sortable: true },
    { key: "customer", label: "Customer", sortable: true },
    { key: "product", label: "Product", sortable: true },
    {
      key: "amount",
      label: "Amount",
      sortable: true,
      render: (row: Order) => (
        <span className="font-medium">{formatCurrency(row.amount)}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row: Order) => <Badge label={row.status} variant={row.status} />,
    },
    {
      key: "date",
      label: "Date",
      sortable: true,
      render: (row: Order) => formatDate(row.date),
    },
  ];

  return (
    <DashboardShell
      title="Orders"
      description="Track and manage customer orders"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-sm">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search orders..."
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading && <LoadingSpinner />}
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
      {!loading && data && (
        <>
          <p className="mb-3 text-sm text-slate-500">
            {data.total} order{data.total !== 1 ? "s" : ""} found
          </p>
          <DataTable data={data.orders} columns={columns} pageSize={8} />
        </>
      )}
    </DashboardShell>
  );
}
