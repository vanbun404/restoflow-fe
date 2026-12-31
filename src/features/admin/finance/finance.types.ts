export type FinancePeriod = "today" | "week" | "month";

export interface FinanceChartPoint {
  label: string;
  revenue: number; // triệu đồng
  profit: number; // triệu đồng
}

export interface FinancePeriodSummary {
  rev: string;
  revSub: string;
  cogs: string;
  cogsSub: string;
  opex: string;
  opexSub: string;
  profit: string;
  profitSub: string;
  chartTitle: string;
  chartSubtitle: string;
  avgLabel: string;
  peakLabel: string;
  series: FinanceChartPoint[];
}
