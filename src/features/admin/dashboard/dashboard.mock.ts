import type {
  DashboardPeriod,
  InventoryAlertItem,
  PeriodDashboardData,
  RecentOrderItem,
} from "./dashboard.types";

export const ADMIN_DASHBOARD_ENDPOINTS = {
  OVERVIEW: "/api/admin/dashboard",
  EXPORT_REPORT: "/api/admin/reports/export",
} as const;

export const DASHBOARD_PERIOD_DATA: Record<
  DashboardPeriod,
  PeriodDashboardData
> = {
  today: {
    revenue: "42.850.000 đ",
    delta: "+12,4%",
    revenueSub: "vs hôm qua",
    profit: "26.140.000 đ",
    marginLabel: "61,0% biên",
    cogsSub: "Vốn: 16.710.000 đ",
    orders: "128 đơn",
    ordersBadge: "14 đang nấu",
    avgOrder: "TB 334.700 đ",
    chartTitle: "Doanh thu & Giá vốn theo khung giờ",
    chartSubtitle: "So sánh doanh thu gộp và chi phí nguyên liệu trong ngày",
    chartSeries: [
      { label: "10h", revenue: 2.8, cogs: 1.1 },
      { label: "12h", revenue: 8.6, cogs: 3.4 },
      { label: "14h", revenue: 4.3, cogs: 1.7 },
      { label: "16h", revenue: 3.5, cogs: 1.4 },
      { label: "18h", revenue: 9.8, cogs: 3.8 },
      { label: "20h", revenue: 11.2, cogs: 4.4 },
      { label: "22h", revenue: 5.5, cogs: 2.2 },
    ],
  },
  "7days": {
    revenue: "286.400.000 đ",
    delta: "+8,7%",
    revenueSub: "vs 7 ngày trước",
    profit: "174.700.000 đ",
    marginLabel: "61,0% biên",
    cogsSub: "Vốn: 111.700.000 đ",
    orders: "864 đơn",
    ordersBadge: "TB 123 đơn/ngày",
    avgOrder: "TB 331.400 đ",
    chartTitle: "Doanh thu & Giá vốn 7 ngày qua",
    chartSubtitle: "So sánh doanh thu gộp và chi phí nguyên liệu theo ngày",
    chartSeries: [
      { label: "T2", revenue: 34.2, cogs: 13.3 },
      { label: "T3", revenue: 36.8, cogs: 14.3 },
      { label: "T4", revenue: 38.5, cogs: 15.0 },
      { label: "T5", revenue: 39.1, cogs: 15.2 },
      { label: "T6", revenue: 45.4, cogs: 17.7 },
      { label: "T7", revenue: 49.6, cogs: 19.3 },
      { label: "CN", revenue: 42.8, cogs: 16.7 },
    ],
  },
  month: {
    revenue: "1.148.200.000 đ",
    delta: "+15,2%",
    revenueSub: "vs tháng trước",
    profit: "700.400.000 đ",
    marginLabel: "61,0% biên",
    cogsSub: "Vốn: 447.800.000 đ",
    orders: "3.492 đơn",
    ordersBadge: "TB 116 đơn/ngày",
    avgOrder: "TB 328.800 đ",
    chartTitle: "Doanh thu & Giá vốn theo tuần (Tháng này)",
    chartSubtitle: "Tổng hợp doanh thu gộp và giá vốn nguyên liệu theo tuần",
    chartSeries: [
      { label: "Tuần 1", revenue: 268.4, cogs: 104.7 },
      { label: "Tuần 2", revenue: 282.1, cogs: 110.0 },
      { label: "Tuần 3", revenue: 294.6, cogs: 114.9 },
      { label: "Tuần 4", revenue: 303.1, cogs: 118.2 },
    ],
  },
};

export const MOCK_INVENTORY_ALERTS: InventoryAlertItem[] = [
  {
    id: "ing-01",
    name: "Bơ lạt Anchor (kg)",
    detail: "Tồn: 0,4 · Giữ: 0,4 · Khả dụng: 0,0 kg",
    severity: "error",
    badgeLabel: "Hết khả dụng",
  },
  {
    id: "ing-02",
    name: "Thịt bò Úc thăn ngoại (kg)",
    detail: "Tồn: 2,5 · Giữ: 1,2 · Khả dụng: 1,3 kg",
    severity: "warning",
    badgeLabel: "Sắp hết",
  },
  {
    id: "ing-03",
    name: "Sốt tiêu đen (lít)",
    detail: "Tồn: 0,8 · Giữ: 0,3 · Khả dụng: 0,5 lít",
    severity: "warning",
    badgeLabel: "Sắp hết",
  },
];

export const MOCK_RECENT_ORDERS: RecentOrderItem[] = [
  {
    code: "#ORD-1048",
    table: "Bàn 12",
    itemCount: "5 món",
    total: "890.000 đ",
    status: "preparing",
    statusLabel: "Đang chế biến",
  },
  {
    code: "#ORD-1047",
    table: "Bàn 05",
    itemCount: "3 món",
    total: "425.000 đ",
    status: "checkout",
    statusLabel: "Chờ thanh toán",
  },
  {
    code: "#ORD-1046",
    table: "Bàn 08",
    itemCount: "4 món",
    total: "645.000 đ",
    status: "paid",
    statusLabel: "Đã thanh toán",
  },
  {
    code: "#ORD-1045",
    table: "Bàn 02",
    itemCount: "2 món",
    total: "275.000 đ",
    status: "paid",
    statusLabel: "Đã thanh toán",
  },
];
