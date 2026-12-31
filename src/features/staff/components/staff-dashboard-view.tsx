"use client";

import Link from "next/link";
import { BellRing, ConciergeBell, Utensils } from "lucide-react";
import { StatusBadge } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { useStaff } from "../context/staff-provider";
import { StaffMainChrome } from "./staff-app-shell";

export function StaffDashboardView() {
  const {
    tables,
    readyDishes,
    requests,
    pendingRequestCount,
    markReadyDishDelivered,
    advanceSupportRequest,
  } = useStaff();

  const activeTables = tables.filter((t) => t.status !== "empty");
  const urgentCount = requests.filter(
    (r) => r.state === "pending" && r.urgent,
  ).length;
  const occupancyPct =
    tables.length > 0
      ? Math.round((activeTables.length / tables.length) * 100)
      : 0;

  const topReady = readyDishes.slice(0, 2);
  const topRequests = requests
    .filter((r) => r.state === "pending")
    .slice(0, 2);
  const topActiveTables = activeTables.slice(0, 4);

  return (
    <StaffMainChrome>
      {/* Greeting & Shift Status */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Tổng quan ca làm
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Khu vực phụ trách: Tầng 1 &amp; Sân vườn
          </p>
        </div>
        <StatusBadge tone="success" dot>
          Đang trực
        </StatusBadge>
      </div>

      {/* 3 Compact KPI Cards */}
      <section
        aria-label="Chỉ số ca làm việc"
        className="grid grid-cols-3 gap-2.5"
      >
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm">
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Bàn hoạt động
          </p>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
            {activeTables.length}
            <span className="text-body-sm font-normal text-light-on-surface-variant">
              /{tables.length}
            </span>
          </p>
          <p className="font-body text-label-sm text-light-primary mt-0.5 tabular-nums">
            {occupancyPct}% công suất
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm">
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Yêu cầu mới
          </p>
          <p className="font-headline text-headline-md text-on-danger-container tabular-nums mt-1">
            {pendingRequestCount}
          </p>
          <p className="font-body text-label-sm text-on-warning-container mt-0.5 tabular-nums">
            {urgentCount > 0 ? `${urgentCount} khẩn cấp` : "Ổn định"}
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm">
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Món chờ giao
          </p>
          <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">
            {readyDishes.length}
          </p>
          <p className="font-body text-label-sm text-light-primary mt-0.5">
            {readyDishes.length > 0 ? "Bếp vừa ra" : "Đã giao hết"}
          </p>
        </div>
      </section>

      {/* Món chờ giao ngay */}
      <section aria-label="Món chờ giao ngay" className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface inline-flex items-center gap-1.5">
            <ConciergeBell className="w-[18px] h-[18px] text-light-primary" />
            <span>Món chờ giao ngay</span>
          </h2>
          <Link
            href={ROUTES.STAFF.READY}
            className="font-body text-label-md text-light-primary hover:underline"
          >
            Xem tất cả ({readyDishes.length})
          </Link>
        </div>

        {topReady.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 text-center font-body text-body-sm text-light-on-surface-variant">
            Tất cả món bếp ra đã được giao lên bàn.
          </div>
        ) : (
          topReady.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-semibold tabular-nums">
                    {item.tableName}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded font-body text-label-sm ${
                      item.isUrgent
                        ? "bg-warning-container text-on-warning-container"
                        : "bg-success-container text-on-success-container"
                    }`}
                  >
                    {item.waitLabel}
                  </span>
                </div>
                <p className="font-body text-title-md text-light-on-surface font-semibold mt-1 truncate">
                  {item.dishTitle}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {item.stationLabel} · {item.note}
                </p>
              </div>
              <button
                type="button"
                onClick={() => markReadyDishDelivered(item.id)}
                className="shrink-0 px-3 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md font-medium hover:opacity-90 cursor-pointer"
              >
                Đã giao
              </button>
            </article>
          ))
        )}
      </section>

      {/* Yêu cầu mới */}
      <section aria-label="Yêu cầu mới" className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface inline-flex items-center gap-1.5">
            <BellRing className="w-[18px] h-[18px] text-on-warning-container" />
            <span>Yêu cầu mới</span>
          </h2>
          <Link
            href={ROUTES.STAFF.REQUESTS}
            className="font-body text-label-md text-light-primary hover:underline"
          >
            Xem tất cả ({pendingRequestCount})
          </Link>
        </div>

        {topRequests.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 text-center font-body text-body-sm text-light-on-surface-variant">
            Hiện không còn yêu cầu chờ tiếp nhận.
          </div>
        ) : (
          topRequests.map((req) => (
            <article
              key={req.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded font-body text-label-sm font-semibold tabular-nums ${
                      req.urgent
                        ? "bg-danger-container text-on-danger-container"
                        : "bg-warning-container text-on-warning-container"
                    }`}
                  >
                    {req.tableName}
                  </span>
                  <span
                    className={`font-body text-label-sm truncate ${
                      req.urgent
                        ? "text-on-danger-container font-medium"
                        : "text-light-on-surface-variant"
                    }`}
                  >
                    {req.badgeLabel} · {req.timeAgo.replace(" trước", "")}
                  </span>
                </div>
                <p className="font-body text-title-md text-light-on-surface font-medium mt-1 truncate">
                  {req.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => advanceSupportRequest(req.id, "progress")}
                className="shrink-0 px-3 py-2 rounded-lg bg-light-primary-container text-light-on-primary-container font-body text-label-md font-medium hover:opacity-90 cursor-pointer"
              >
                Tiếp nhận
              </button>
            </article>
          ))
        )}
      </section>

      {/* Bàn đang phục vụ */}
      <section aria-label="Bàn đang phục vụ" className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface inline-flex items-center gap-1.5">
            <Utensils className="w-[18px] h-[18px] text-light-primary" />
            <span>Bàn đang phục vụ</span>
          </h2>
          <Link
            href={ROUTES.STAFF.TABLES}
            className="font-body text-label-md text-light-primary hover:underline"
          >
            Sơ đồ bàn
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {topActiveTables.map((table) => (
            <Link
              key={table.id}
              href={ROUTES.STAFF.TABLE_DETAIL(table.id)}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm hover:border-light-primary transition-colors flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-headline text-title-md text-light-on-surface tabular-nums">
                  {table.name}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-body text-[11px] font-medium ${
                    table.status === "checkout"
                      ? "bg-info-container text-on-info-container"
                      : table.status === "alert"
                        ? "bg-warning-container text-on-warning-container"
                        : "bg-light-primary-container text-light-on-primary-container"
                  }`}
                >
                  {table.status === "checkout"
                    ? "Chờ TT"
                    : `${table.guestCount} khách`}
                </span>
              </div>
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {table.guestCount} khách · {table.minutesElapsed}p
                </p>
                <p className="font-body text-title-md text-light-on-surface font-semibold tabular-nums mt-0.5">
                  {formatVnd(table.totalAmount)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </StaffMainChrome>
  );
}
