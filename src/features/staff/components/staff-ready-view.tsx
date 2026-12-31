"use client";

import { useState } from "react";
import { ConciergeBell } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { useStaff } from "../context/staff-provider";
import type { StaffReadyStation } from "../types/staff.types";
import { StaffMainChrome } from "./staff-app-shell";

type StationFilter = "all" | StaffReadyStation;

export function StaffReadyView() {
  const { readyDishes, markReadyDishDelivered } = useStaff();
  const [stationFilter, setStationFilter] = useState<StationFilter>("all");

  const hotCount = readyDishes.filter((d) => d.station === "hot").length;
  const barCount = readyDishes.filter((d) => d.station === "bar").length;

  const visible =
    stationFilter === "all"
      ? readyDishes
      : readyDishes.filter((d) => d.station === stationFilter);

  return (
    <StaffMainChrome>
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Món chờ phục vụ
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Món đã hoàn thành tại quầy ra món
          </p>
        </div>
        <span className="shrink-0 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-body text-label-sm font-semibold tabular-nums">
          {readyDishes.length} món ready
        </span>
      </div>

      {/* Station Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
        {(
          [
            { key: "all", label: `Tất cả (${readyDishes.length})` },
            { key: "hot", label: `Bếp nóng (${hotCount})` },
            { key: "bar", label: `Quầy bar (${barCount})` },
          ] as const
        ).map((chip) => {
          const active = stationFilter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => setStationFilter(chip.key)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                active
                  ? "bg-light-primary text-light-on-primary font-medium"
                  : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Ready Dishes List */}
      <section aria-label="Danh sách món chờ giao" className="flex flex-col gap-3">
        {visible.length === 0 ? (
          <EmptyState
            icon={<ConciergeBell className="w-8 h-8" />}
            title="Không còn món chờ giao"
            description="Tất cả món ăn & đồ uống tại quầy đã được phục vụ lên bàn."
          />
        ) : (
          visible.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 shadow-sm flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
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
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  {item.stationLabel}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-body text-title-md text-light-on-surface font-semibold truncate">
                    {item.dishTitle}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {item.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => markReadyDishDelivered(item.id)}
                  className="shrink-0 px-3.5 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md font-medium hover:opacity-90 cursor-pointer"
                >
                  Xác nhận đã giao
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </StaffMainChrome>
  );
}
