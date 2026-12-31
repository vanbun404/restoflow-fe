"use client";

import { useState } from "react";
import {
  BellRing,
  ChefHat,
  ConciergeBell,
  CreditCard,
  RefreshCw,
  Utensils,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import {
  KpiCard,
  StatusBadge,
  ToastBanner,
  type UiTone,
} from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import {
  MOCK_CASHIER_PENDING,
  MOCK_KITCHEN_QUEUE,
  MOCK_LIVE_TABLES,
  MOCK_WAITER_REQUESTS,
} from "./operations.mock";
import type { TableLiveStatus, TableZoneFilter } from "./operations.types";

const TABLE_STATUS_TONE: Record<TableLiveStatus, UiTone> = {
  empty: "success",
  occupied: "info",
  checkout: "warning",
  cleaning: "neutral",
};

const LEGEND_ITEMS = [
  { label: "Trống", dotClass: "bg-success" },
  { label: "Có khách", dotClass: "bg-info" },
  { label: "Chờ thanh toán", dotClass: "bg-warning" },
  { label: "Chờ dọn", dotClass: "bg-light-outline" },
] as const;

export function AdminOperationsView() {
  const [zone, setZone] = useState<TableZoneFilter>("all");
  const [lastUpdated, setLastUpdated] = useState("18:00");
  const { toast, showToast } = useToast(2300);

  const visibleTables =
    zone === "all"
      ? MOCK_LIVE_TABLES
      : MOCK_LIVE_TABLES.filter((t) => t.zone === zone);

  function handleRefresh() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setLastUpdated(`${hh}:${mm}`);
    showToast("Đã đồng bộ dữ liệu vận hành mới nhất.");
  }

  return (
    <>
      <AdminPageHeader
        title="Giám sát vận hành"
        subtitle={`Thứ Ba, 29/12/2026 · Cập nhật realtime lúc ${lastUpdated}`}
        actions={
          <>
            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <RefreshCw className="w-[18px] h-[18px]" />
              <span>Làm mới</span>
            </button>
            <button
              type="button"
              onClick={() =>
                showToast("Đã gửi thông báo nhắc ca trực tới Bếp & Phục vụ.")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <BellRing className="w-[18px] h-[18px]" />
              <span>Nhắc ca trực</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Tổng quan 4 bộ phận vận hành"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
        >
          <KpiCard
            label="Sơ đồ bàn"
            value="18 / 24 bàn"
            subtext="14 có khách · 3 chờ TT"
            icon={<Utensils className="w-5 h-5" />}
            iconTone="primary"
          />
          <KpiCard
            label="Hàng đợi bếp"
            value="14 món"
            subtext="TB 9 phút · 2 quá ngưỡng"
            icon={<ChefHat className="w-5 h-5" />}
            iconTone="warning"
          />
          <KpiCard
            label="Phục vụ"
            value="5 yêu cầu"
            subtext="3 món ready · 2 gọi hỗ trợ"
            icon={<ConciergeBell className="w-5 h-5" />}
            iconTone="info"
          />
          <KpiCard
            label="Thu ngân"
            value="3 hóa đơn"
            subtext="2 QR đối soát · 1 tiền mặt"
            icon={<CreditCard className="w-5 h-5" />}
            iconTone="secondary"
          />
        </section>

        <section
          aria-label="Theo dõi sơ đồ bàn và hàng đợi bộ phận"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
        >
          {/* Left: Live Table Map (8 cols) */}
          <article className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <header className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Sơ đồ bàn trực tiếp
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Chọn khu vực hoặc nhấn vào bàn để xem tiến độ đơn
                </p>
              </div>
              <div
                className="inline-flex items-center p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant"
                role="tablist"
                aria-label="Lọc theo khu vực"
              >
                {(
                  [
                    { key: "all", label: "Tất cả (12)" },
                    { key: "A", label: "Khu A" },
                    { key: "B", label: "Khu B" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={zone === tab.key}
                    onClick={() => setZone(tab.key)}
                    className={`px-3 py-1 rounded-md font-body text-label-md transition-colors cursor-pointer ${
                      zone === tab.key
                        ? "bg-light-surface-container-lowest text-light-on-surface shadow-sm"
                        : "text-light-on-surface-variant hover:text-light-on-surface"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </header>

            <div className="flex flex-wrap items-center gap-4">
              {LEGEND_ITEMS.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface"
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${item.dotClass}`} />
                  <span>{item.label}</span>
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {visibleTables.map((table) => {
                const isMutedCard =
                  table.status === "empty" || table.status === "cleaning";
                const secondaryClass =
                  table.secondaryTone === "primary"
                    ? "text-light-primary"
                    : table.secondaryTone === "warning"
                      ? "text-on-warning-container"
                      : table.secondaryTone === "danger"
                        ? "text-on-danger-container"
                        : "text-light-on-surface-variant";

                return (
                  <div
                    key={table.id}
                    className={`p-3.5 rounded-xl border border-light-outline-variant flex flex-col gap-2 ${
                      isMutedCard
                        ? "bg-light-surface-container-low"
                        : "bg-light-surface-container-lowest"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline text-title-md text-light-on-surface">
                        {table.name}
                      </span>
                      <StatusBadge tone={TABLE_STATUS_TONE[table.status]} dot>
                        {table.statusLabel}
                      </StatusBadge>
                    </div>
                    <p
                      className={`font-body text-body-sm tabular-nums ${
                        isMutedCard
                          ? "text-light-on-surface-variant"
                          : "text-light-on-surface"
                      }`}
                    >
                      {table.primaryInfo}
                    </p>
                    <p
                      className={`font-body text-body-sm tabular-nums ${secondaryClass}`}
                    >
                      {table.secondaryInfo}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Right: Live Queues (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Bếp &amp; Pha chế
                </h2>
                <StatusBadge tone="danger">2 quá ngưỡng</StatusBadge>
              </header>
              <ul className="divide-y divide-light-outline-variant">
                {MOCK_KITCHEN_QUEUE.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="font-body text-title-md text-light-on-surface">
                        {item.dish}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.meta}
                      </p>
                    </div>
                    <StatusBadge
                      tone={
                        item.tone === "danger"
                          ? "danger"
                          : item.tone === "info"
                            ? "info"
                            : "neutral"
                      }
                      className="font-mono"
                    >
                      {item.elapsed}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Phục vụ &amp; Yêu cầu
                </h2>
                <StatusBadge tone="info">5 mục</StatusBadge>
              </header>
              <ul className="divide-y divide-light-outline-variant">
                {MOCK_WAITER_REQUESTS.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-body text-title-md text-light-on-surface">
                        {item.title}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {item.meta}
                      </p>
                    </div>
                    <StatusBadge
                      tone={item.tone === "danger" ? "danger" : "success"}
                    >
                      {item.badge}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Thu ngân chờ xử lý
                </h2>
                <StatusBadge tone="warning">3 hóa đơn</StatusBadge>
              </header>
              <ul className="divide-y divide-light-outline-variant">
                {MOCK_CASHIER_PENDING.map((item) => (
                  <li
                    key={item.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-body text-title-md text-light-on-surface tabular-nums">
                        {item.title}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.meta}
                      </p>
                    </div>
                    <StatusBadge
                      tone={item.tone === "warning" ? "warning" : "info"}
                    >
                      {item.badge}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </main>

      <ToastBanner message={toast} />
    </>
  );
}
