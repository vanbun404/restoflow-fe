export type DashboardPeriod = "today" | "7days" | "month";

export interface ChartPoint {
  label: string;
  revenue: number; // triệu VND
  cogs: number; // triệu VND
}

export interface PeriodDashboardData {
  revenue: string;
  delta: string;
  revenueSub: string;
  profit: string;
  marginLabel: string;
  cogsSub: string;
  orders: string;
  ordersBadge: string;
  avgOrder: string;
  chartTitle: string;
  chartSubtitle: string;
  chartSeries: ChartPoint[];
}

export interface InventoryAlertItem {
  id: string;
  name: string;
  detail: string;
  severity: "error" | "warning";
  badgeLabel: string;
}

export interface RecentOrderItem {
  code: string;
  table: string;
  itemCount: string;
  total: string;
  status: "preparing" | "checkout" | "paid";
  statusLabel: string;
}
