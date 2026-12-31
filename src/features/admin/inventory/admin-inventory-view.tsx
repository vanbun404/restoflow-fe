"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  Banknote,
  BellRing,
  ClipboardCheck,
  Filter,
  Package,
  Plus,
  Search,
  ShoppingCart,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import { EmptyState, KpiCard, StatusBadge, ToastBanner } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { useToast } from "@/hooks/use-toast";
import { formatQty, formatVnd } from "@/utils/format";
import {
  INITIAL_INVENTORY_MATERIALS,
  MATERIAL_GROUPS,
  getStockHealth,
} from "./inventory.mock";
import type {
  InventoryMaterial,
  MaterialGroup,
  StockHealth,
} from "./inventory.types";
import { MaterialFormModal } from "./material-form-modal";
import { QuickRestockModal } from "./quick-restock-modal";

export function AdminInventoryView() {
  const [materials, setMaterials] = useState<InventoryMaterial[]>(
    INITIAL_INVENTORY_MATERIALS,
  );
  const [activeGroup, setActiveGroup] = useState<"Tất cả" | MaterialGroup>(
    "Tất cả",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "alerts" | StockHealth
  >("all");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [restockItem, setRestockItem] = useState<InventoryMaterial | null>(
    null,
  );
  const { toast, showToast } = useToast();

  const lowItems = materials.filter((m) => getStockHealth(m) === "low");
  const outItems = materials.filter((m) => getStockHealth(m) === "out");
  const alertItems = [...outItems, ...lowItems];
  const totalValue = materials.reduce(
    (sum, m) => sum + m.stock * m.unitPrice,
    0,
  );

  const filteredMaterials = materials.filter((m) => {
    const matchGroup = activeGroup === "Tất cả" || m.group === activeGroup;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.sku.toLowerCase().includes(q);
    const health = getStockHealth(m);
    const matchStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "alerts"
          ? health === "low" || health === "out"
          : health === statusFilter;
    return matchGroup && matchSearch && matchStatus;
  });

  function handleAddMaterial(
    data: Omit<InventoryMaterial, "id" | "location">,
  ) {
    const created: InventoryMaterial = {
      id: String(Date.now()),
      location: "Kho tổng · Kệ mới",
      ...data,
    };
    setMaterials((prev) => [created, ...prev]);
    setAddModalOpen(false);
    showToast(`Đã thêm nguyên liệu "${created.name}" vào kho.`);
  }

  function handleConfirmRestock(item: InventoryMaterial, addQty: number) {
    setMaterials((prev) =>
      prev.map((m) =>
        m.id === item.id
          ? { ...m, stock: Number((m.stock + addQty).toFixed(2)) }
          : m,
      ),
    );
    showToast(`Đã nhập thêm ${formatQty(addQty, item.unit)} ${item.name}.`);
    setRestockItem(null);
  }

  return (
    <>
      <AdminPageHeader
        title="Tổng quan kho nguyên liệu"
        subtitle="Thứ Ba, 29/12/2026 · Chi nhánh Q.1 · Cập nhật trừ kho tự động"
        actions={
          <>
            <Link
              href={ROUTES.ADMIN.INVENTORY_OPERATIONS}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg"
            >
              <ClipboardCheck className="w-[18px] h-[18px]" />
              <span>Kiểm kê nhanh</span>
            </Link>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span>Thêm nguyên liệu</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Chỉ số tồn kho"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <KpiCard
            label="Tổng mã nguyên liệu"
            value={materials.length}
            subtext="Đang theo dõi tại kho Q.1"
            icon={<Package className="w-[18px] h-[18px]" />}
            iconTone="neutral"
          />
          <KpiCard
            label="Tổng giá trị tồn kho"
            value={formatVnd(totalValue)}
            subtext="Tính theo đơn giá nhập gần nhất"
            subtextTone="success"
            icon={<Banknote className="w-[18px] h-[18px]" />}
            iconTone="success"
          />
          <KpiCard
            label="Sắp hết tồn kho"
            value={lowItems.length}
            subtext="Dưới mức định mức tối thiểu"
            subtextTone="warning"
            icon={<AlertTriangle className="w-[18px] h-[18px]" />}
            iconTone="warning"
          />
          <KpiCard
            label="Hết hàng khẩn cấp"
            value={outItems.length}
            subtext={`Ảnh hưởng ${outItems.length} món trên thực đơn`}
            subtextTone="danger"
            icon={<AlertCircle className="w-[18px] h-[18px]" />}
            iconTone="danger"
          />
        </section>

        {alertItems.length > 0 ? (
          <section
            aria-label="Cảnh báo nguyên liệu cần nhập"
            className="bg-warning-container/60 border border-warning/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <BellRing className="w-5 h-5 text-on-warning-container mt-0.5 shrink-0" />
              <div>
                <p className="font-body text-title-md text-on-warning-container">
                  Cần nhập bổ sung {alertItems.length} nguyên liệu dưới ngưỡng
                  an toàn
                </p>
                <p className="font-body text-body-sm text-on-warning-container/90 mt-0.5">
                  {alertItems
                    .map((item) =>
                      item.stock <= 0
                        ? `${item.name} (0 ${item.unit} · Hết hàng)`
                        : `${item.name} (${formatQty(item.stock, item.unit)} / min ${formatQty(item.minStock, item.unit)})`,
                    )
                    .join(", ")}
                  .
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setStatusFilter((prev) =>
                  prev === "alerts" ? "all" : "alerts",
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-label-md hover:bg-light-surface-container-low shrink-0 cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              <span>
                {statusFilter === "alerts"
                  ? "Hiện tất cả kho"
                  : "Lọc mục cần nhập"}
              </span>
            </button>
          </section>
        ) : null}

        <section
          aria-label="Bộ lọc kho nguyên liệu"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3"
        >
          <div
            role="tablist"
            aria-label="Nhóm nguyên liệu"
            className="flex flex-wrap items-center gap-2"
          >
            {(["Tất cả", ...MATERIAL_GROUPS] as const).map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={activeGroup === group}
                onClick={() => setActiveGroup(group)}
                className={`px-3.5 py-2 rounded-lg font-body text-label-lg transition-colors cursor-pointer ${
                  activeGroup === group
                    ? "bg-light-primary text-light-on-primary"
                    : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nguyên liệu, mã..."
                aria-label="Tìm nguyên liệu"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as "all" | "alerts" | StockHealth,
                )
              }
              aria-label="Lọc theo trạng thái tồn"
              className="py-2 pl-3 pr-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="alerts">Cần nhập gấp (Sắp hết &amp; Hết)</option>
              <option value="ok">Đủ tồn kho</option>
              <option value="low">Sắp hết</option>
              <option value="out">Hết hàng</option>
            </select>
          </div>
        </section>

        <section aria-label="Danh sách nguyên liệu tồn kho">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Danh sách tồn kho hiện tại
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Hiển thị {filteredMaterials.length} nguyên liệu
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[185px]">
                      Nguyên liệu
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[128px]">
                      Nhóm
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[160px]">
                      Tồn kho / Tối thiểu
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[112px] whitespace-nowrap">
                      Đơn giá nhập
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[112px] whitespace-nowrap">
                      Giá trị tồn
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[108px]">
                      Trạng thái
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[88px]">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {filteredMaterials.map((m) => {
                    const health = getStockHealth(m);
                    const ratio =
                      m.minStock > 0
                        ? Math.min(100, (m.stock / (m.minStock * 2)) * 100)
                        : 100;
                    const barColor =
                      health === "ok"
                        ? "bg-success"
                        : health === "low"
                          ? "bg-warning"
                          : "bg-danger";

                    return (
                      <tr
                        key={m.id}
                        className="hover:bg-light-surface-container-low transition-colors"
                      >
                        <td className="px-4 py-3">
                          <p className="font-body text-title-md text-light-on-surface">
                            {m.name}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 flex items-center gap-2">
                            <span className="font-mono text-mono-md text-light-outline">
                              {m.sku}
                            </span>
                            <span>· {m.location}</span>
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge tone="neutral">{m.group}</StatusBadge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-between gap-2 text-body-sm font-body tabular-nums">
                            <span className="font-medium text-light-on-surface">
                              {formatQty(m.stock, m.unit)}
                            </span>
                            <span className="text-light-outline">
                              Min: {formatQty(m.minStock, m.unit)}
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-light-surface-container mt-1.5 overflow-hidden">
                            <div
                              className={`h-full ${barColor} rounded-full transition-all`}
                              style={{ width: `${ratio}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-body text-body-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                          {formatVnd(m.unitPrice)}/{m.unit}
                        </td>
                        <td className="px-4 py-3 text-right font-body text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                          {formatVnd(m.stock * m.unitPrice)}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge
                            tone={
                              health === "ok"
                                ? "success"
                                : health === "low"
                                  ? "warning"
                                  : "danger"
                            }
                            dot
                          >
                            {health === "ok"
                              ? "Đủ hàng"
                              : health === "low"
                                ? "Sắp hết"
                                : "Hết hàng"}
                          </StatusBadge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setRestockItem(m)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-body text-label-md transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Nhập</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredMaterials.length === 0 ? (
              <EmptyState
                icon={<Package className="w-9 h-9" />}
                title="Không tìm thấy nguyên liệu phù hợp"
                description="Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm."
              />
            ) : null}
          </div>
        </section>
      </main>

      <MaterialFormModal
        key={addModalOpen ? "open-add-mat" : "closed-add-mat"}
        open={addModalOpen}
        defaultSku={`NL-0${65 + materials.length}`}
        onClose={() => setAddModalOpen(false)}
        onSave={handleAddMaterial}
      />

      <QuickRestockModal
        key={restockItem?.id ?? "closed-restock"}
        item={restockItem}
        onClose={() => setRestockItem(null)}
        onConfirm={handleConfirmRestock}
      />

      <ToastBanner message={toast} />
    </>
  );
}
