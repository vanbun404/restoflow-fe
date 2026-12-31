"use client";

import { useState } from "react";
import {
  CloudDownload,
  History,
  Save,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import { ToastBanner } from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import { AuditLogsTab } from "./audit-logs-tab";
import { RestaurantSettingsTab } from "./restaurant-settings-tab";
import {
  AUDIT_MODULES,
  INITIAL_AUDIT_LOGS,
  INITIAL_RESTAURANT_SETTINGS,
} from "./settings.mock";
import type {
  AuditModule,
  RestaurantSettingsState,
} from "./settings.types";

export function AdminSettingsView() {
  const [activeTab, setActiveTab] = useState<"audit" | "settings">("audit");
  const [searchQuery, setSearchQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState<"all" | AuditModule>("all");
  const [settings, setSettings] = useState<RestaurantSettingsState>(
    INITIAL_RESTAURANT_SETTINGS,
  );
  const { toast, showToast } = useToast();

  const filteredLogs = INITIAL_AUDIT_LOGS.filter((log) => {
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      log.user.toLowerCase().includes(q) ||
      log.detail.toLowerCase().includes(q);
    const matchModule = moduleFilter === "all" || log.module === moduleFilter;
    return matchSearch && matchModule;
  });

  function updateSetting<K extends keyof RestaurantSettingsState>(
    key: K,
    value: RestaurantSettingsState[K],
  ) {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <>
      <AdminPageHeader
        title="Nhật ký & Cài đặt hệ thống"
        subtitle="Thứ Ba, 29/12/2026 · Chi nhánh Q.1 · RestoFlow v2.4.0"
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                showToast(
                  "Đã tạo bản sao lưu dữ liệu hệ thống ngày 29/12/2026.",
                )
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <CloudDownload className="w-[18px] h-[18px]" />
              <span>Sao lưu dữ liệu</span>
            </button>
            <button
              type="button"
              onClick={() =>
                showToast("Đã lưu cấu hình hệ thống & đồng bộ chi nhánh Q.1.")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <Save className="w-[18px] h-[18px]" />
              <span>Lưu cấu hình</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Chuyển đổi nhật ký và cài đặt"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3"
        >
          <div
            role="tablist"
            aria-label="Nhật ký và cấu hình"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "audit"}
              onClick={() => setActiveTab("audit")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-body text-label-lg transition-colors cursor-pointer ${
                activeTab === "audit"
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              <History className="w-[18px] h-[18px]" />
              <span>Nhật ký hoạt động (QL-17)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "settings"}
              onClick={() => setActiveTab("settings")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-body text-label-lg transition-colors cursor-pointer ${
                activeTab === "settings"
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              <SlidersHorizontal className="w-[18px] h-[18px]" />
              <span>Cài đặt nhà hàng (QL-18)</span>
            </button>
          </div>

          {activeTab === "audit" ? (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-60">
                <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm nhân sự, thao tác..."
                  aria-label="Tìm kiếm nhật ký"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <select
                value={moduleFilter}
                onChange={(e) =>
                  setModuleFilter(e.target.value as "all" | AuditModule)
                }
                aria-label="Lọc theo phân hệ"
                className="py-2 pl-3 pr-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="all">Tất cả phân hệ</option>
                {AUDIT_MODULES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </section>

        {activeTab === "audit" ? (
          <AuditLogsTab logs={filteredLogs} />
        ) : (
          <RestaurantSettingsTab
            settings={settings}
            onUpdate={updateSetting}
          />
        )}
      </main>

      <ToastBanner message={toast} />
    </>
  );
}
