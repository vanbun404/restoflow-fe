import type { FinancePeriod, FinancePeriodSummary } from "./finance.types";

export const ADMIN_FINANCE_ENDPOINTS = {
  REVENUE: "/api/admin/reports/revenue",
  PROFIT: "/api/admin/reports/profit",
  EXPORT: "/api/admin/reports/export",
} as const;

export const FINANCE_PERIOD_DATA: Record<FinancePeriod, FinancePeriodSummary> =
  {
    today: {
      rev: "33.600.000 đ",
      revSub: "+8,4% so với hôm qua",
      cogs: "10.450.000 đ",
      cogsSub: "31,1% doanh thu · Đạt định mức",
      opex: "6.800.000 đ",
      opexSub: "20,2% doanh thu · Chi phí theo ngày",
      profit: "16.350.000 đ",
      profitSub: "Biên ròng 48,7%",
      chartTitle: "Biểu đồ Doanh thu & Lợi nhuận hôm nay",
      chartSubtitle: "Đơn vị: triệu đồng · Theo khung giờ phục vụ",
      avgLabel: "4.800.000 đ / khung giờ",
      peakLabel: "20h (9.400.000 đ)",
      series: [
        { label: "10h", revenue: 2.1, profit: 1.0 },
        { label: "12h", revenue: 6.4, profit: 3.1 },
        { label: "14h", revenue: 3.2, profit: 1.5 },
        { label: "16h", revenue: 2.5, profit: 1.2 },
        { label: "18h", revenue: 6.8, profit: 3.3 },
        { label: "20h", revenue: 9.4, profit: 4.6 },
        { label: "22h", revenue: 3.2, profit: 1.6 },
      ],
    },
    week: {
      rev: "245.700.000 đ",
      revSub: "+11,5% so với tuần trước",
      cogs: "76.900.000 đ",
      cogsSub: "31,3% doanh thu · Đạt định mức",
      opex: "52.400.000 đ",
      opexSub: "21,3% doanh thu · Lương ca & điện nước",
      profit: "116.400.000 đ",
      profitSub: "Biên ròng 47,4%",
      chartTitle: "Biểu đồ Doanh thu & Lợi nhuận 7 ngày qua",
      chartSubtitle:
        "Đơn vị: triệu đồng · Đỉnh cao cuối tuần thứ Bảy & Chủ Nhật",
      avgLabel: "35.100.000 đ",
      peakLabel: "Thứ Bảy 27/12 (48.200.000 đ)",
      series: [
        { label: "23/12", revenue: 24.5, profit: 11.0 },
        { label: "24/12", revenue: 28.0, profit: 12.6 },
        { label: "25/12", revenue: 35.4, profit: 15.9 },
        { label: "26/12", revenue: 31.2, profit: 14.1 },
        { label: "27/12", revenue: 48.2, profit: 21.7 },
        { label: "28/12", revenue: 44.8, profit: 20.1 },
        { label: "29/12", revenue: 33.6, profit: 15.1 },
      ],
    },
    month: {
      rev: "842.500.000 đ",
      revSub: "+14,2% so với kỳ trước",
      cogs: "264.500.000 đ",
      cogsSub: "31,4% doanh thu · Đạt định mức",
      opex: "198.000.000 đ",
      opexSub: "23,5% doanh thu · Mặt bằng, lương",
      profit: "380.000.000 đ",
      profitSub: "Biên ròng 45,1%",
      chartTitle: "Biểu đồ Doanh thu & Lợi nhuận 7 ngày gần nhất (Tháng 12)",
      chartSubtitle:
        "Đơn vị: triệu đồng · Đỉnh cao cuối tuần thứ Bảy & Chủ Nhật",
      avgLabel: "35.100.000 đ",
      peakLabel: "Thứ Bảy 27/12 (48.200.000 đ)",
      series: [
        { label: "23/12", revenue: 24.5, profit: 11.0 },
        { label: "24/12", revenue: 28.0, profit: 12.6 },
        { label: "25/12", revenue: 35.4, profit: 15.9 },
        { label: "26/12", revenue: 31.2, profit: 14.1 },
        { label: "27/12", revenue: 48.2, profit: 21.7 },
        { label: "28/12", revenue: 44.8, profit: 20.1 },
        { label: "29/12", revenue: 33.6, profit: 15.1 },
      ],
    },
  };

export const PAYMENT_CHANNELS = [
  {
    label: "Chuyển khoản / VietQR",
    share: "58% · 488,6 tr",
    pct: 58,
    barClass: "bg-light-primary",
  },
  {
    label: "Tiền mặt tại quầy",
    share: "24% · 202,2 tr",
    pct: 24,
    barClass: "bg-accent",
  },
  {
    label: "Thẻ & Ví điện tử",
    share: "18% · 151,7 tr",
    pct: 18,
    barClass: "bg-info",
  },
];

export const TOP_DISH_PROFITABILITY = [
  {
    id: "top-1",
    name: "Lẩu Thái hải sản chua cay",
    category: "Món chính",
    qty: "412 phần",
    revenue: "148.320.000 đ",
    cogs: "51.170.000 đ",
    grossProfit: "97.150.000 đ",
    marginPct: "65,5%",
  },
  {
    id: "top-2",
    name: "Bò bít tết sốt tiêu đen",
    category: "Món chính",
    qty: "520 phần",
    revenue: "127.400.000 đ",
    cogs: "41.028.000 đ",
    grossProfit: "86.372.000 đ",
    marginPct: "67,8%",
  },
  {
    id: "top-3",
    name: "Trà đào cam sả",
    category: "Đồ uống",
    qty: "1.180 ly",
    revenue: "57.820.000 đ",
    cogs: "12.780.000 đ",
    grossProfit: "45.040.000 đ",
    marginPct: "77,9%",
  },
  {
    id: "top-4",
    name: "Gỏi ngó sen tôm thịt",
    category: "Món phụ",
    qty: "490 phần",
    revenue: "46.550.000 đ",
    cogs: "11.770.000 đ",
    grossProfit: "34.780.000 đ",
    marginPct: "74,7%",
  },
];
