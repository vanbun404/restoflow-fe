"use client";

import {
  Clock,
  LogOut,
  SquareKanban,
  UserRound,
} from "lucide-react";
import { RestoFlowLogo, StatusBadge } from "@/components/ui";
import { KITCHEN_STATION_FILTERS } from "../constants/kitchen.constants";
import type {
  KitchenMainTab,
  KitchenStationFilter,
} from "../types/kitchen.types";

interface KitchenHeaderProps {
  chefName: string;
  stationFilter: KitchenStationFilter;
  onChangeStation: (station: KitchenStationFilter) => void;
  mainTab: KitchenMainTab;
  onChangeMainTab: (tab: KitchenMainTab) => void;
  onLogout: () => void;
}

export function KitchenHeader({
  chefName,
  stationFilter,
  onChangeStation,
  mainTab,
  onChangeMainTab,
  onLogout,
}: KitchenHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
      {/* Brand & Shift Info */}
      <div className="flex items-center gap-3 min-w-0">
        <RestoFlowLogo size={40} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-headline text-title-lg text-light-on-surface">
              RestoFlow KDS
            </span>
            <StatusBadge tone="primary">Bếp &amp; Pha chế</StatusBadge>
            <StatusBadge tone="success" dot>
              Realtime
            </StatusBadge>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5 mt-0.5 truncate">
            <UserRound className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {chefName} · Ca tối (17:00 – 22:00)
            </span>
          </p>
        </div>
      </div>

      {/* Center Station Filter Pills */}
      <div
        role="tablist"
        aria-label="Lọc khu vực bếp"
        className="flex items-center gap-1 bg-light-surface-container-low p-1 rounded-lg border border-light-outline-variant overflow-x-auto max-w-full"
      >
        {KITCHEN_STATION_FILTERS.map((item) => {
          const active = stationFilter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeStation(item.key)}
              className={`px-3 py-1.5 rounded-md font-body text-label-md transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? "bg-light-surface-container-lowest text-light-on-surface font-medium shadow-sm"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Right View Switcher & Logout */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onChangeMainTab("queue")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-body text-label-md font-medium transition-colors cursor-pointer ${
            mainTab === "queue"
              ? "bg-light-primary text-light-on-primary"
              : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
          }`}
        >
          <SquareKanban className="w-[18px] h-[18px]" />
          <span>Hàng đợi bếp</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeMainTab("history")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-body text-label-md font-medium transition-colors cursor-pointer ${
            mainTab === "history"
              ? "bg-light-primary text-light-on-primary"
              : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
          }`}
        >
          <Clock className="w-[18px] h-[18px]" />
          <span>Lịch sử (BP-04)</span>
        </button>

        <button
          type="button"
          onClick={onLogout}
          title="Đăng xuất khỏi KDS"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-danger-container hover:text-on-danger-container hover:border-danger-container transition-colors font-body text-label-md cursor-pointer"
        >
          <LogOut className="w-[17px] h-[17px]" />
          <span className="hidden sm:inline">Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}
