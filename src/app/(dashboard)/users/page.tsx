"use client";

import { useMemo, useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { DataTable } from "@/components/ui/DataTable";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { SearchInput } from "@/components/ui/SearchInput";
import { useApiQuery } from "@/hooks/useApiQuery";
import { formatDate } from "@/lib/utils";
import type { User } from "@/types";

interface UsersResponse {
  users: User[];
  total: number;
}

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");

  const url = useMemo(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (role !== "all") params.set("role", role);
    if (status !== "all") params.set("status", status);
    const query = params.toString();
    return `/api/users${query ? `?${query}` : ""}`;
  }, [search, role, status]);

  const { data, loading, error } = useApiQuery<UsersResponse>(url);

  const columns = [
    {
      key: "name",
      label: "User",
      sortable: true,
      render: (row: User) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
            {row.avatar}
          </div>
          <div>
            <p className="font-medium text-slate-900 dark:text-white">{row.name}</p>
            <p className="text-xs text-slate-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: "id", label: "ID", sortable: true },
    {
      key: "role",
      label: "Role",
      sortable: true,
      render: (row: User) => <Badge label={row.role} variant={row.role} />,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row: User) => <Badge label={row.status} variant={row.status} />,
    },
    {
      key: "joinedAt",
      label: "Joined",
      sortable: true,
      render: (row: User) => formatDate(row.joinedAt),
    },
  ];

  return (
    <DashboardShell
      title="Users"
      description="Manage and filter registered users"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-sm">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by name, email, or ID..."
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="customer">Customer</option>
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {loading && <LoadingSpinner />}
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
      {!loading && data && (
        <>
          <p className="mb-3 text-sm text-slate-500">
            {data.total} user{data.total !== 1 ? "s" : ""} found
          </p>
          <DataTable data={data.users} columns={columns} pageSize={8} />
        </>
      )}
    </DashboardShell>
  );
}
