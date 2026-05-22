import type { CategorySale, Order, RevenuePoint, User } from "@/types";

export const dashboardMetrics = [
  { label: "Total Revenue", value: 128450, change: 12.5, trend: "up" as const },
  { label: "Total Orders", value: 1842, change: 8.2, trend: "up" as const },
  { label: "Active Users", value: 3241, change: 3.1, trend: "up" as const },
  { label: "Conversion Rate", value: 4.8, change: 1.2, trend: "down" as const },
];

export const revenueData: RevenuePoint[] = [
  { month: "Jan", revenue: 12400, orders: 142 },
  { month: "Feb", revenue: 15800, orders: 178 },
  { month: "Mar", revenue: 14200, orders: 165 },
  { month: "Apr", revenue: 18900, orders: 210 },
  { month: "May", revenue: 22100, orders: 245 },
  { month: "Jun", revenue: 19800, orders: 228 },
  { month: "Jul", revenue: 24500, orders: 272 },
  { month: "Aug", revenue: 26200, orders: 289 },
  { month: "Sep", revenue: 23800, orders: 261 },
  { month: "Oct", revenue: 28400, orders: 312 },
  { month: "Nov", revenue: 30100, orders: 335 },
  { month: "Dec", revenue: 32250, orders: 358 },
];

export const categorySales: CategorySale[] = [
  { name: "Electronics", value: 35, color: "#4f46e5" },
  { name: "Clothing", value: 25, color: "#06b6d4" },
  { name: "Home", value: 20, color: "#10b981" },
  { name: "Books", value: 12, color: "#f59e0b" },
  { name: "Other", value: 8, color: "#8b5cf6" },
];

export const users: User[] = [
  { id: "USR-001", name: "Ayesha Khan", email: "ayesha@email.com", role: "admin", status: "active", joinedAt: "2024-01-15", avatar: "AK" },
  { id: "USR-002", name: "Hassan Ali", email: "hassan@email.com", role: "manager", status: "active", joinedAt: "2024-02-20", avatar: "HA" },
  { id: "USR-003", name: "Fatima Noor", email: "fatima@email.com", role: "customer", status: "active", joinedAt: "2024-03-10", avatar: "FN" },
  { id: "USR-004", name: "Bilal Ahmed", email: "bilal@email.com", role: "customer", status: "inactive", joinedAt: "2024-04-05", avatar: "BA" },
  { id: "USR-005", name: "Sara Malik", email: "sara@email.com", role: "manager", status: "active", joinedAt: "2024-05-12", avatar: "SM" },
  { id: "USR-006", name: "Usman Raza", email: "usman@email.com", role: "customer", status: "active", joinedAt: "2024-06-18", avatar: "UR" },
  { id: "USR-007", name: "Zainab Shah", email: "zainab@email.com", role: "customer", status: "active", joinedAt: "2024-07-22", avatar: "ZS" },
  { id: "USR-008", name: "Omar Farooq", email: "omar@email.com", role: "customer", status: "inactive", joinedAt: "2024-08-30", avatar: "OF" },
  { id: "USR-009", name: "Hina Tariq", email: "hina@email.com", role: "manager", status: "active", joinedAt: "2024-09-14", avatar: "HT" },
  { id: "USR-010", name: "Imran Qureshi", email: "imran@email.com", role: "customer", status: "active", joinedAt: "2024-10-08", avatar: "IQ" },
  { id: "USR-011", name: "Nadia Hussain", email: "nadia@email.com", role: "customer", status: "active", joinedAt: "2024-11-02", avatar: "NH" },
  { id: "USR-012", name: "Kamran Siddiqui", email: "kamran@email.com", role: "admin", status: "active", joinedAt: "2024-12-01", avatar: "KS" },
];

export const orders: Order[] = [
  { id: "ORD-1001", customer: "Ayesha Khan", email: "ayesha@email.com", product: "Wireless Headphones", amount: 89.99, status: "completed", date: "2025-05-20" },
  { id: "ORD-1002", customer: "Hassan Ali", email: "hassan@email.com", product: "Smart Watch", amount: 249.99, status: "processing", date: "2025-05-21" },
  { id: "ORD-1003", customer: "Fatima Noor", email: "fatima@email.com", product: "Laptop Stand", amount: 45.0, status: "pending", date: "2025-05-21" },
  { id: "ORD-1004", customer: "Bilal Ahmed", email: "bilal@email.com", product: "USB-C Hub", amount: 34.99, status: "cancelled", date: "2025-05-19" },
  { id: "ORD-1005", customer: "Sara Malik", email: "sara@email.com", product: "Mechanical Keyboard", amount: 129.99, status: "completed", date: "2025-05-22" },
  { id: "ORD-1006", customer: "Usman Raza", email: "usman@email.com", product: "Monitor 27\"", amount: 329.0, status: "completed", date: "2025-05-22" },
  { id: "ORD-1007", customer: "Zainab Shah", email: "zainab@email.com", product: "Webcam HD", amount: 59.99, status: "pending", date: "2025-05-22" },
  { id: "ORD-1008", customer: "Omar Farooq", email: "omar@email.com", product: "Desk Lamp", amount: 28.5, status: "processing", date: "2025-05-18" },
  { id: "ORD-1009", customer: "Hina Tariq", email: "hina@email.com", product: "Ergonomic Mouse", amount: 42.0, status: "completed", date: "2025-05-17" },
  { id: "ORD-1010", customer: "Imran Qureshi", email: "imran@email.com", product: "SSD 1TB", amount: 89.0, status: "completed", date: "2025-05-16" },
  { id: "ORD-1011", customer: "Nadia Hussain", email: "nadia@email.com", product: "Phone Case", amount: 15.99, status: "pending", date: "2025-05-23" },
  { id: "ORD-1012", customer: "Kamran Siddiqui", email: "kamran@email.com", product: "Bluetooth Speaker", amount: 79.99, status: "processing", date: "2025-05-23" },
  { id: "ORD-1013", customer: "Ayesha Khan", email: "ayesha@email.com", product: "Tablet Stand", amount: 22.0, status: "completed", date: "2025-05-15" },
  { id: "ORD-1014", customer: "Hassan Ali", email: "hassan@email.com", product: "Gaming Mousepad", amount: 18.99, status: "cancelled", date: "2025-05-14" },
  { id: "ORD-1015", customer: "Fatima Noor", email: "fatima@email.com", product: "Noise Cancelling Earbuds", amount: 119.0, status: "completed", date: "2025-05-13" },
];
