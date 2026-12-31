"use client";

import { useState } from "react";
import {
  Banknote,
  Download,
  Package,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import { KpiCard, StatusBadge, ToastBanner } from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import {
  FINANCE_PERIOD_DATA,
  PAYMENT_CHANNELS,
  TOP_DISH_PROFITABILITY,
} from "./finance.mock";
import type { FinancePeriod } from "./finance.types";
import { RevenueProfitChart } from "./revenue-profit-chart";

const PERIOD_TABS: { key: FinancePeriod; label: string }[] = [
  { key: "today", label: "Hôm nay" },
  { key: "week", label: "7 ngày" },
  { key: "month", label: "Tháng 12" },
];

export function AdminFinanceView() {
  const [period, setPeriod] = useState<FinancePeriod>("month");
  const { toast, showToast } = useToast();
  const current = FINANCE_PERIOD_DATA[period];

  return (
    <>
      <AdminPageHeader
        title="Doanh thu & Lợi nhuận"
        subtitle="Thứ Ba, 29/12/2026 · Chi nhánh Q.1 · Đối soát hóa đơn POS & VietQR"
        actions={
          <>
            <div
              className="inline-flex rounded-lg border border-light-outline-variant bg-light-surface-container-low p-1"
              role="group"
              aria-label="Chọn kỳ báo cáo"
            >
              {PERIOD_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setPeriod(tab.key)}
                  className={`px-3 py-1 rounded-md font-body text-label-md transition-colors cursor-pointer ${
                    period === tab.key
                      ? "bg-light-surface-container-lowest text-light-on-surface shadow-sm"
                      : "text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                showToast("Đã tổng hợp báo cáo doanh thu & lợi nhuận (mock).")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <Download className="w-[18px] h-[18px]" />
              <span>Xuất báo cáo</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Chỉ số doanh thu và lợi nhuận"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <KpiCard
            label="Tổng doanh thu"
            value={current.rev}
            subtext={current.revSub}
            subtextTone="success"
            icon={<Banknote className="w-[18px] h-[18px]" />}
            iconTone="primary"
          />
          <KpiCard
            label="Giá vốn nguyên liệu"
            value={current.cogs}
            subtext={current.cogsSub}
            icon={<Package className="w-[18px] h-[18px]" />}
            iconTone="neutral"
          />
          <KpiCard
            label="Chi phí vận hành"
            value={current.opex}
            subtext={current.opexSub}
            icon={<Wallet className="w-[18px] h-[18px]" />}
            iconTone="warning"
          />
          <KpiCard
            label="Lợi nhuận ròng"
            value={current.profit}
            valueTone="success"
            subtext={current.profitSub}
            subtextTone="success"
            icon={<TrendingUp className="w-[18px] h-[18px]" />}
            iconTone="success"
          />
        </section>

        <section
          aria-label="Biểu đồ doanh thu và cơ cấu lợi nhuận"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {current.chartTitle}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  {current.chartSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-4 font-body text-body-sm">
                <span className="inline-flex items-center gap-1.5 text-light-on-surface">
                  <span className="w-3 h-3 rounded-xs bg-light-primary inline-block" />
                  <span>Doanh thu</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-light-on-surface">
                  <span className="w-3 h-3 rounded-xs bg-accent inline-block" />
                  <span>Lợi nhuận ròng</span>
                </span>
              </div>
            </div>

            <RevenueProfitChart data={current.series} />

            <div className="flex flex-wrap items-center justify-between gap-2 text-body-sm font-body text-light-on-surface-variant pt-2 border-t border-light-outline-variant">
              <span>
                Trung bình:{" "}
                <strong className="text-light-on-surface tabular-nums">
                  {current.avgLabel}
                </strong>
              </span>
              <span>
                Cao nhất:{" "}
                <strong className="text-light-on-surface tabular-nums">
                  {current.peakLabel}
                </strong>
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 shadow-sm flex flex-col justify-between gap-5">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Cơ cấu thanh toán
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                Phân bổ theo phương thức thu tiền
              </p>

              <div className="mt-4 flex flex-col gap-3">
                {PAYMENT_CHANNELS.map((ch) => (
                  <div key={ch.label}>
                    <div className="flex items-center justify-between text-body-sm font-body mb-1">
                      <span className="text-light-on-surface">{ch.label}</span>
                      <span className="font-medium text-light-on-surface tabular-nums">
                        {ch.share}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                      <div
                        className={`h-full ${ch.barClass} rounded-full`}
                        style={{ width: `${ch.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2 text-body-sm font-body">
              <p className="font-headline text-title-md text-light-on-surface mb-1">
                Tóm tắt lãi lỗ (P&amp;L)
              </p>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">
                  Doanh thu thuần
                </span>
                <span className="text-light-on-surface tabular-nums">
                  {current.rev}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">
                  Giá vốn hàng bán (COGS)
                </span>
                <span className="text-on-danger-container tabular-nums">
                  -{current.cogs}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">
                  Chi phí vận hành
                </span>
                <span className="text-on-danger-container tabular-nums">
                  -{current.opex}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-light-outline-variant font-medium">
                <span className="text-light-on-surface">
                  Lợi nhuận ròng (ước tính)
                </span>
                <span className="text-on-success-container tabular-nums">
                  {current.profit}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Hiệu quả kinh doanh theo món ăn">
          <div className="mb-3">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Hiệu quả doanh thu &amp; Lợi nhuận theo món
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Xếp hạng top món đóng góp lợi nhuận gộp cao nhất trong kỳ
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[230px]">
                      Món ăn
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[100px]">
                      Số lượng
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[130px]">
                      Doanh thu
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[130px]">
                      Giá vốn
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[136px]">
                      Lợi nhuận gộp
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[116px]">
                      Biên gộp
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {TOP_DISH_PROFITABILITY.map((dish) => (
                    <tr
                      key={dish.id}
                      className="hover:bg-light-surface-container-low transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                            <UtensilsCrossed className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-body text-title-md text-light-on-surface truncate">
                              {dish.name}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {dish.category}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {dish.qty}
                      </td>
                      <td className="px-4 py-3 text-right font-body text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {dish.revenue}
                      </td>
                      <td className="px-4 py-3 text-right font-body text-body-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                        {dish.cogs}
                      </td>
                      <td className="px-4 py-3 text-right font-body text-title-md text-on-success-container tabular-nums whitespace-nowrap">
                        {dish.grossProfit}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <StatusBadge tone="success">
                          {dish.marginPct}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <ToastBanner message={toast} />
    </>
  );
}
