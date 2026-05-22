export type OrderStatus = "completed" | "pending" | "cancelled" | "processing";

export interface StatMetric {
  label: string;
  value: number;
  change: number;
  trend: "up" | "down";
}

export interface DashboardStats {
  metrics: StatMetric[];
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "customer";
  status: "active" | "inactive";
  joinedAt: string;
  avatar: string;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  orders: number;
}

export interface CategorySale {
  name: string;
  value: number;
  color: string;
}
