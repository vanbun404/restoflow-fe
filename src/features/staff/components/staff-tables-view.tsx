"use client";

import { useState } from "react";
import Link from "next/link";
import { QrCode } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { STAFF_ZONE_FILTERS } from "../constants/staff.constants";
import { useStaff } from "../context/staff-provider";
import type {
  StaffTable,
  StaffTableStatusFilter,
  StaffTableZoneFilter,
} from "../types/staff.types";
import { StaffMainChrome } from "./staff-app-shell";

function getCardBorderClass(table: StaffTable): string {
  if (table.status === "empty") {
    return "border-light-outline-variant hover:border-light-primary";
  }
  if (table.status === "alert") {
    return table.badgeLabel === "Hối món" ? "border-danger" : "border-accent";
  }
  return "border-light-primary";
}

function getBadgeClass(table: StaffTable): string {
  if (table.status === "empty") {
    return "bg-light-surface-container text-light-on-surface-variant";
  }
  if (table.status === "checkout") {
    return "bg-info-container text-on-info-container";
  }
  if (table.status === "alert") {
    return table.badgeLabel === "Hối món"
      ? "bg-danger-container text-on-danger-container"
      : "bg-warning-container text-on-warning-container";
  }
  return "bg-light-primary-container text-light-on-primary-container";
}

export function StaffTablesView() {
  const { tables } = useStaff();
  const [zoneFilter, setZoneFilter] = useState<StaffTableZoneFilter>("all");
  const [statusFilter, setStatusFilter] =
    useState<StaffTableStatusFilter>("all");

  const emptyCount = tables.filter((t) => t.status === "empty").length;
  const alertCount = tables.filter((t) => t.status === "alert").length;
  const occupiedCount = tables.length - emptyCount;

  const filteredTables = tables.filter((table) => {
    const matchZone = zoneFilter === "all" || table.zone === zoneFilter;
    const matchStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "occupied"
          ? table.status === "occupied" || table.status === "checkout"
          : table.status === statusFilter;
    return matchZone && matchStatus;
  });

  return (
    <StaffMainChrome>
      <div>
        <h1 className="font-headline text-headline-md text-light-on-surface">
          Sơ đồ bàn
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          {occupiedCount} có khách · {emptyCount} trống · {alertCount} cần hỗ
          trợ
        </p>
      </div>

      {/* Zone Tabs */}
      <div
        role="tablist"
        aria-label="Khu vực bàn"
        className="flex items-center gap-2 overflow-x-auto pb-0.5"
      >
        {STAFF_ZONE_FILTERS.map((zone) => {
          const count =
            zone.key === "all"
              ? tables.length
              : tables.filter((t) => t.zone === zone.key).length;
          const active = zoneFilter === zone.key;
          return (
            <button
              key={zone.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setZoneFilter(zone.key)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                active
                  ? "bg-light-primary text-light-on-primary font-medium"
                  : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant"
              }`}
            >
              {zone.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Status Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
        {(
          [
            { key: "all", label: "Tất cả", dot: null },
            {
              key: "empty",
              label: `Trống (${emptyCount})`,
              dot: "bg-light-surface-container-high",
            },
            {
              key: "occupied",
              label: `Có khách (${occupiedCount - alertCount})`,
              dot: "bg-light-primary",
            },
            {
              key: "alert",
              label: `Cần hỗ trợ (${alertCount})`,
              dot: "bg-accent",
            },
          ] as const
        ).map((chip) => {
          const active = statusFilter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => setStatusFilter(chip.key)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-body text-label-sm transition-colors cursor-pointer ${
                active
                  ? "bg-light-surface-container text-light-on-surface font-medium"
                  : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant"
              }`}
            >
              {chip.dot ? (
                <span className={`w-2 h-2 rounded-full ${chip.dot}`} />
              ) : null}
              <span>{chip.label}</span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Table Grid */}
      <section aria-label="Danh sách bàn" className="grid grid-cols-2 gap-3">
        {filteredTables.map((table) => {
          const href =
            table.status === "empty"
              ? `${ROUTES.STAFF.ORDER}?table=${table.id}`
              : ROUTES.STAFF.TABLE_DETAIL(table.id);

          return (
            <Link
              key={table.id}
              href={href}
              className={`bg-light-surface-container-lowest border rounded-xl p-3 shadow-sm flex flex-col justify-between min-h-[112px] transition-colors ${getCardBorderClass(
                table,
              )}`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
                  {table.name}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-body text-[11px] font-medium ${getBadgeClass(
                    table,
                  )}`}
                >
                  {table.badgeLabel}
                </span>
              </div>

              {table.status === "empty" ? (
                <div className="flex items-center justify-between text-light-on-surface-variant font-body text-body-sm mt-2">
                  <span>
                    {table.zoneLabel} · {table.seats} ghế
                  </span>
                  <QrCode className="w-[18px] h-[18px] shrink-0" />
                </div>
              ) : (
                <div className="mt-2">
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {table.guestCount} khách · {table.minutesElapsed} phút
                  </p>
                  <p className="font-body text-title-md text-light-on-surface font-semibold tabular-nums">
                    {formatVnd(table.totalAmount)}
                  </p>
                </div>
              )}
            </Link>
          );
        })}
      </section>
    </StaffMainChrome>
  );
}
