"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Banknote,
  ChefHat,
  CreditCard,
  Download,
  Plus,
  Receipt,
  TrendingUp,
  Utensils,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import { KpiCard, StatusBadge, ToastBanner } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { useToast } from "@/hooks/use-toast";
import {
  DASHBOARD_PERIOD_DATA,
  MOCK_INVENTORY_ALERTS,
  MOCK_RECENT_ORDERS,
} from "./dashboard.mock";
import type { DashboardPeriod } from "./dashboard.types";
import { RevenueCogsChart } from "./revenue-cogs-chart";

const PERIOD_OPTIONS: { key: DashboardPeriod; label: string }[] = [
  { key: "today", label: "Hôm nay" },
  { key: "7days", label: "7 ngày" },
  { key: "month", label: "Tháng này" },
];

const TABLE_BREAKDOWN = [
  { label: "Trống", count: 6, dotClass: "bg-success" },
  { label: "Có khách", count: 14, dotClass: "bg-info" },
  { label: "Chờ thu tiền", count: 3, dotClass: "bg-warning" },
  { label: "Chờ dọn", count: 1, dotClass: "bg-light-outline" },
] as const;

export function AdminDashboardView() {
  const [period, setPeriod] = useState<DashboardPeriod>("today");
  const { toast, showToast } = useToast();
  const current = DASHBOARD_PERIOD_DATA[period];

  return (
    <>
      <AdminPageHeader
        title="Dashboard tổng quan"
        subtitle="Thứ Ba, 29/12/2026 · Ca tối đang hoạt động"
        actions={
          <>
            <div
              className="inline-flex items-center p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant"
              role="group"
              aria-label="Chọn kỳ thống kê"
            >
              {PERIOD_OPTIONS.map((option) => {
                const active = period === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setPeriod(option.key)}
                    className={`px-3 py-1.5 rounded-md font-body text-label-md transition-colors cursor-pointer ${
                      active
                        ? "bg-light-surface-container-lowest text-light-on-surface shadow-sm"
                        : "text-light-on-surface-variant hover:text-light-on-surface"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                showToast("Đang tổng hợp báo cáo tổng quan (mock).")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <Download className="w-[18px] h-[18px]" />
              <span>Xuất báo cáo</span>
            </button>

            <Link
              href={ROUTES.ADMIN.INVENTORY_OPERATIONS}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span>Tạo phiếu nhập</span>
            </Link>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        {/* KPI Summary Row (4 cards) */}
        <section
          aria-label="Chỉ số kinh doanh chính"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
        >
          <KpiCard
            label="Doanh thu ước tính"
            value={current.revenue}
            icon={<Banknote className="w-5 h-5" />}
            iconTone="primary"
            footer={
              <div className="flex items-center gap-2 flex-wrap">
                <StatusBadge tone="success">{current.delta}</StatusBadge>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {current.revenueSub}
                </span>
              </div>
            }
          />
          <KpiCard
            label="Lãi gộp ước tính"
            value={current.profit}
            icon={<TrendingUp className="w-5 h-5" />}
            iconTone="warning"
            footer={
              <div className="flex items-center gap-2 flex-wrap">
                <StatusBadge tone="primary">{current.marginLabel}</StatusBadge>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {current.cogsSub}
                </span>
              </div>
            }
          />
          <KpiCard
            label="Tổng đơn hàng"
            value={current.orders}
            icon={<Receipt className="w-5 h-5" />}
            iconTone="info"
            footer={
              <div className="flex items-center gap-2 flex-wrap">
                <StatusBadge tone="info">{current.ordersBadge}</StatusBadge>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {current.avgOrder}
                </span>
              </div>
            }
          />
          <KpiCard
            label="Bàn đang phục vụ"
            value="18 / 24 bàn"
            icon={<Utensils className="w-5 h-5" />}
            iconTone="secondary"
            footer={
              <div className="flex items-center gap-2 flex-wrap">
                <StatusBadge tone="warning">75% công suất</StatusBadge>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  6 bàn trống
                </span>
              </div>
            }
          />
        </section>

        {/* Analytical Row: Recharts Bar Chart + Live Operations Pulse */}
        <section
          aria-label="Biểu đồ doanh thu và giám sát vận hành"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
        >
          <article className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
            <header className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {current.chartTitle}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  {current.chartSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-body text-label-md text-light-on-surface">
                  <span
                    className="w-2.5 h-2.5 rounded-xs bg-light-primary"
                    aria-hidden="true"
                  />
                  <span>Doanh thu</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-body text-label-md text-light-on-surface">
                  <span
                    className="w-2.5 h-2.5 rounded-xs bg-accent"
                    aria-hidden="true"
                  />
                  <span>Giá vốn</span>
                </span>
              </div>
            </header>

            <RevenueCogsChart data={current.chartSeries} />
          </article>

          <article className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Nhịp độ vận hành
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Trạng thái bàn, bếp và thu ngân
                </p>
              </div>
              <Link
                href={ROUTES.ADMIN.OPERATIONS}
                className="font-body text-label-md text-light-primary hover:underline"
              >
                Chi tiết
              </Link>
            </header>

            <div className="flex flex-col gap-3">
              <p className="font-body text-label-md text-light-on-surface-variant">
                Phân bổ 24 bàn
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TABLE_BREAKDOWN.map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2 font-body text-body-sm text-light-on-surface">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${item.dotClass}`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-body text-body-md text-light-on-surface">
                  <ChefHat className="w-[18px] h-[18px] text-light-primary" />
                  <span>Bếp &amp; Pha chế</span>
                </span>
                <span className="font-body text-label-md text-light-on-surface tabular-nums">
                  14 món · TB 9 phút
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-body text-body-md text-light-on-surface">
                  <CreditCard className="w-[18px] h-[18px] text-accent" />
                  <span>Thu ngân</span>
                </span>
                <StatusBadge tone="warning">2 QR chờ đối soát</StatusBadge>
              </div>
            </div>
          </article>
        </section>

        {/* Bottom Row: Inventory Alerts + Recent Orders Table */}
        <section
          aria-label="Cảnh báo tồn kho và đơn hàng gần đây"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
        >
          <article className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-4">
              <header className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Cảnh báo tồn kho
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                    3 nguyên liệu dưới mức an toàn
                  </p>
                </div>
                <StatusBadge tone="danger">Cần nhập gấp</StatusBadge>
              </header>

              <ul className="divide-y divide-light-outline-variant">
                {MOCK_INVENTORY_ALERTS.map((item) => (
                  <li
                    key={item.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-body text-title-md text-light-on-surface">
                        {item.name}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {item.detail}
                      </p>
                    </div>
                    <StatusBadge
                      tone={item.severity === "error" ? "danger" : "warning"}
                      dot
                    >
                      {item.badgeLabel}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
              <Link
                href={ROUTES.ADMIN.INVENTORY}
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                Xem tất cả nguyên liệu
              </Link>
              <Link
                href={ROUTES.ADMIN.INVENTORY_OPERATIONS}
                className="px-3.5 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md hover:opacity-90 transition-opacity"
              >
                Lập phiếu nhập
              </Link>
            </footer>
          </article>

          <article className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm flex flex-col overflow-hidden">
            <header className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Đơn hàng gần đây
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Cập nhật theo thời gian thực từ QR &amp; Phục vụ
                </p>
              </div>
              <Link
                href={ROUTES.ADMIN.OPERATIONS}
                className="font-body text-label-md text-light-primary hover:underline"
              >
                Xem tất cả
              </Link>
            </header>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Mã đơn
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Bàn
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Số món
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right">
                      Tổng tiền
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Trạng thái
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {MOCK_RECENT_ORDERS.map((order) => (
                    <tr
                      key={order.code}
                      className="hover:bg-light-surface-container-low transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-mono-md text-light-on-surface">
                        {order.code}
                      </td>
                      <td className="px-4 py-3 font-body text-body-md text-light-on-surface">
                        {order.table}
                      </td>
                      <td className="px-4 py-3 font-body text-body-md text-light-on-surface-variant tabular-nums">
                        {order.itemCount}
                      </td>
                      <td className="px-4 py-3 font-body text-body-md text-light-on-surface text-right tabular-nums">
                        {order.total}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          tone={
                            order.status === "preparing"
                              ? "info"
                              : order.status === "checkout"
                                ? "warning"
                                : "success"
                          }
                          dot
                        >
                          {order.statusLabel}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </section>
      </main>

      <ToastBanner message={toast} />
    </>
  );
}
