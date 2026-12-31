"use client";

import { useState } from "react";
import {
  Armchair,
  Ban,
  CheckCircle2,
  Download,
  Map,
  Pencil,
  Plus,
  QrCode,
  Search,
  Utensils,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import { KpiCard, StatusBadge, ToastBanner } from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import { TableFormModal } from "./table-form-modal";
import { TableQrPreviewCard } from "./table-qr-preview-card";
import { INITIAL_ADMIN_TABLES, TABLE_ZONES } from "./tables.mock";
import type { AdminTableRecord, TableZone } from "./tables.types";

function randomSuffix() {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
}

export function AdminTablesView() {
  const [tables, setTables] =
    useState<AdminTableRecord[]>(INITIAL_ADMIN_TABLES);
  const [selectedId, setSelectedId] = useState<string>(
    INITIAL_ADMIN_TABLES[0].id,
  );
  const [search, setSearch] = useState("");
  const [zoneFilter, setZoneFilter] = useState<"all" | TableZone>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<AdminTableRecord | null>(
    null,
  );
  const { toast, showToast } = useToast();

  const filteredTables = tables.filter((t) => {
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.qrCode.toLowerCase().includes(q);
    const matchZ = zoneFilter === "all" || t.zone === zoneFilter;
    return matchQ && matchZ;
  });

  const selectedTable =
    tables.find((t) => t.id === selectedId) ?? tables[0] ?? null;

  const activeCount = tables.filter((t) => t.status === "active").length;
  const totalSeats = tables.reduce((sum, t) => sum + t.seats, 0);

  function handleSaveTable(payload: {
    name: string;
    zone: TableZone;
    seats: number;
  }) {
    if (editingTable) {
      setTables((prev) =>
        prev.map((t) =>
          t.id === editingTable.id ? { ...t, ...payload } : t,
        ),
      );
      showToast(`Đã cập nhật ${payload.name}`);
    } else {
      const codeNum = String(tables.length + 1).padStart(2, "0");
      const qrCode = `QR-B${codeNum}-${randomSuffix()}`;
      const newTable: AdminTableRecord = {
        id: `tbl-${Date.now()}`,
        ...payload,
        qrCode,
        qrUrl: `restoflow.vn/t/${qrCode.toLowerCase()}`,
        status: "active",
      };
      setTables((prev) => [newTable, ...prev]);
      setSelectedId(newTable.id);
      showToast(`Đã thêm ${newTable.name} và tạo mã ${newTable.qrCode}`);
    }
    setModalOpen(false);
  }

  function handleToggleStatus(table: AdminTableRecord) {
    const nextStatus = table.status === "active" ? "disabled" : "active";
    setTables((prev) =>
      prev.map((t) => (t.id === table.id ? { ...t, status: nextStatus } : t)),
    );
    showToast(
      nextStatus === "active"
        ? `Đã kích hoạt lại ${table.name}`
        : `Đã ngừng sử dụng ${table.name}`,
    );
  }

  function handleRotateQr() {
    if (!selectedTable) return;
    const prefix = selectedTable.qrCode.split("-").slice(0, 2).join("-");
    const nextCode = `${prefix}-${randomSuffix()}`;
    const nextUrl = `restoflow.vn/t/${nextCode.toLowerCase()}`;
    setTables((prev) =>
      prev.map((t) =>
        t.id === selectedTable.id
          ? { ...t, qrCode: nextCode, qrUrl: nextUrl }
          : t,
      ),
    );
    showToast(`Đã cấp mã QR mới ${nextCode} cho ${selectedTable.name}`);
  }

  return (
    <>
      <AdminPageHeader
        title="Quản lý bàn & mã QR"
        subtitle={`Thứ Ba, 29/12/2026 · ${tables.length} bàn · ${activeCount} mã QR đang kích hoạt`}
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                showToast("Đang đóng gói tất cả mã QR để tải xuống (mock).")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <Download className="w-[18px] h-[18px]" />
              <span>Tải tất cả QR</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingTable(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span>Thêm bàn mới</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Thống kê bàn và mã QR"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
        >
          <KpiCard
            label="Tổng số bàn"
            value={`${tables.length} bàn`}
            subtext={`${activeCount} đang mở · ${tables.length - activeCount} ngừng dùng`}
            icon={<Utensils className="w-5 h-5" />}
            iconTone="primary"
          />
          <KpiCard
            label="Khu vực phục vụ"
            value="3 khu vực"
            subtext="Khu A · Khu B · Sân vườn"
            icon={<Map className="w-5 h-5" />}
            iconTone="info"
          />
          <KpiCard
            label="Mã QR kích hoạt"
            value={`${activeCount} / ${tables.length} mã`}
            subtext="Sẵn sàng quét gọi món"
            icon={<QrCode className="w-5 h-5" />}
            iconTone="success"
          />
          <KpiCard
            label="Tổng sức chứa"
            value={`${totalSeats} chỗ`}
            subtext={`Trung bình ${Math.round(totalSeats / Math.max(tables.length, 1))} chỗ / bàn`}
            icon={<Armchair className="w-5 h-5" />}
            iconTone="warning"
          />
        </section>

        <section
          aria-label="Danh sách bàn và trình tạo mã QR"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
        >
          <article className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm flex flex-col overflow-hidden">
            <div className="p-6 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-sm">
                <Search className="w-[18px] h-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm tên bàn hoặc mã QR..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Lọc theo khu vực"
              >
                {(["all", ...TABLE_ZONES] as const).map((z) => {
                  const active = zoneFilter === z;
                  return (
                    <button
                      key={z}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setZoneFilter(z)}
                      className={`px-3 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                        active
                          ? "bg-light-primary text-light-on-primary"
                          : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
                      }`}
                    >
                      {z === "all" ? "Tất cả" : z}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Bàn
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Khu vực
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Sức chứa
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                      Mã QR
                    </th>
                    <th className="px-4 py-3 min-w-[140px] font-body text-label-md text-light-on-surface-variant">
                      Trạng thái
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {filteredTables.map((table) => {
                    const isSelected = selectedTable?.id === table.id;
                    return (
                      <tr
                        key={table.id}
                        onClick={() => setSelectedId(table.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-light-primary-container/30"
                            : "hover:bg-light-surface-container-low"
                        }`}
                      >
                        <td
                          className={`px-4 py-3 font-body text-title-md ${
                            table.status === "disabled"
                              ? "text-light-on-surface-variant"
                              : "text-light-on-surface"
                          }`}
                        >
                          {table.name}
                        </td>
                        <td className="px-4 py-3 font-body text-body-md text-light-on-surface-variant">
                          {table.zone}
                        </td>
                        <td className="px-4 py-3 font-body text-body-md text-light-on-surface-variant tabular-nums">
                          {table.seats} chỗ
                        </td>
                        <td
                          className={`px-4 py-3 font-mono text-mono-md ${
                            table.status === "disabled"
                              ? "text-light-outline"
                              : "text-light-on-surface"
                          }`}
                        >
                          {table.qrCode}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge
                            tone={table.status === "active" ? "success" : "danger"}
                            dot
                          >
                            {table.status === "active" ? "Đang dùng" : "Ngừng dùng"}
                          </StatusBadge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div
                            className="inline-flex items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setEditingTable(table);
                                setModalOpen(true);
                              }}
                              aria-label={`Sửa ${table.name}`}
                              className="p-1.5 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface cursor-pointer"
                            >
                              <Pencil className="w-[17px] h-[17px]" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(table)}
                              aria-label={
                                table.status === "active"
                                  ? `Ngừng sử dụng ${table.name}`
                                  : `Kích hoạt lại ${table.name}`
                              }
                              className={`p-1.5 rounded-lg cursor-pointer ${
                                table.status === "active"
                                  ? "text-light-on-surface-variant hover:bg-danger-container hover:text-on-danger-container"
                                  : "text-light-primary hover:bg-light-primary-container"
                              }`}
                            >
                              {table.status === "active" ? (
                                <Ban className="w-[17px] h-[17px]" />
                              ) : (
                                <CheckCircle2 className="w-[17px] h-[17px]" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <footer className="px-5 py-3.5 border-t border-light-outline-variant flex items-center justify-between gap-3 bg-light-surface-container-lowest">
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Hiển thị {filteredTables.length} / {tables.length} bàn
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled
                  className="px-3 py-1.5 rounded-lg border border-light-outline-variant text-light-outline opacity-50 cursor-not-allowed font-body text-label-md"
                >
                  Trước
                </button>
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md tabular-nums"
                >
                  1
                </button>
                <button
                  type="button"
                  disabled
                  className="px-3 py-1.5 rounded-lg border border-light-outline-variant text-light-outline opacity-50 cursor-not-allowed font-body text-label-md"
                >
                  Sau
                </button>
              </div>
            </footer>
          </article>

          {selectedTable ? (
            <TableQrPreviewCard
              table={selectedTable}
              onDownloadPng={() =>
                showToast(`Đang tải ảnh PNG cho ${selectedTable.qrCode}`)
              }
              onRotateQr={handleRotateQr}
            />
          ) : null}
        </section>
      </main>

      <TableFormModal
        key={editingTable?.id ?? (modalOpen ? "new-table" : "closed")}
        open={modalOpen}
        editingTable={editingTable}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTable}
      />

      <ToastBanner message={toast} />
    </>
  );
}
