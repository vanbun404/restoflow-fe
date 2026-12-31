"use client";

import { useState } from "react";
import {
  ClipboardCheck,
  Clock,
  Plus,
  Search,
  TrendingDown,
  Truck,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import { KpiCard, ToastBanner } from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import { formatVnd } from "@/utils/format";
import { ImportReceiptModal } from "./import-receipt-modal";
import {
  INITIAL_PURCHASE_RECEIPTS,
  INITIAL_STOCKTAKE_ITEMS,
} from "./operations.mock";
import type {
  PurchaseReceipt,
  ReceiptStatus,
  StocktakeItem,
} from "./operations.types";
import { PurchaseReceiptsTab } from "./purchase-receipts-tab";
import { StocktakeTab } from "./stocktake-tab";

export function AdminInventoryOpsView() {
  const [activeTab, setActiveTab] = useState<"imports" | "stocktake">(
    "imports",
  );
  const [receipts, setReceipts] = useState<PurchaseReceipt[]>(
    INITIAL_PURCHASE_RECEIPTS,
  );
  const [stocktakeItems, setStocktakeItems] = useState<StocktakeItem[]>(
    INITIAL_STOCKTAKE_ITEMS,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ReceiptStatus>(
    "all",
  );
  const [importModalOpen, setImportModalOpen] = useState(false);
  const { toast, showToast } = useToast();

  const pendingCount = receipts.filter((r) => r.status === "pending").length;
  const totalImportValue = receipts
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + r.total, 0);

  const filteredReceipts = receipts.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.code.toLowerCase().includes(q) ||
      r.supplier.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  function handleApproveReceipt(id: string) {
    setReceipts((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        showToast(`Đã duyệt nhập kho phiếu ${r.code} và cộng tồn kho.`);
        return { ...r, status: "completed" };
      }),
    );
  }

  function handleCreateReceipt(payload: {
    supplier: string;
    summary: string;
    total: number;
    status: "pending" | "completed";
  }) {
    const nextNum = 43 + (receipts.length - INITIAL_PURCHASE_RECEIPTS.length);
    const code = `#PN-2026-0${nextNum}`;
    const created: PurchaseReceipt = {
      id: String(Date.now()),
      code,
      time: "29/12/2026 · Vừa tạo",
      itemsCount: 1,
      ...payload,
    };
    setReceipts((prev) => [created, ...prev]);
    setImportModalOpen(false);
    setActiveTab("imports");
    showToast(`Đã tạo phiếu nhập ${code}.`);
  }

  function updateStocktakeItem(
    index: number,
    patch: Partial<Pick<StocktakeItem, "actualQty" | "note">>,
  ) {
    setStocktakeItems((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
  }

  return (
    <>
      <AdminPageHeader
        title="Nhập hàng & Kiểm kê kho"
        subtitle={`Thứ Ba, 29/12/2026 · Chi nhánh Q.1 · ${pendingCount} phiếu nhập chờ kiểm nhận`}
        actions={
          <>
            <button
              type="button"
              onClick={() => setActiveTab("stocktake")}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <ClipboardCheck className="w-[18px] h-[18px]" />
              <span>Kiểm kê đối soát</span>
            </button>
            <button
              type="button"
              onClick={() => setImportModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span>Tạo phiếu nhập</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Tổng quan nhập hàng và kiểm kê"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <KpiCard
            label="Phiếu nhập tháng 12"
            value={receipts.length + 13}
            subtext={`Tổng giá trị ${formatVnd(totalImportValue + 16000000)}`}
            icon={<Truck className="w-[18px] h-[18px]" />}
            iconTone="primary"
          />
          <KpiCard
            label="Chờ giao & Kiểm nhận"
            value={pendingCount}
            subtext="Dự kiến giao trong hôm nay"
            subtextTone="info"
            icon={<Clock className="w-[18px] h-[18px]" />}
            iconTone="info"
          />
          <KpiCard
            label="Đợt kiểm kê tháng 12"
            value={4}
            subtext="Kiểm kê định kỳ mỗi cuối tuần"
            icon={<ClipboardCheck className="w-[18px] h-[18px]" />}
            iconTone="neutral"
          />
          <KpiCard
            label="Chênh lệch kiểm kê"
            value="-185.000 đ"
            subtext="-0,38% tổng giá trị tồn kho"
            subtextTone="warning"
            icon={<TrendingDown className="w-[18px] h-[18px]" />}
            iconTone="warning"
          />
        </section>

        <section
          aria-label="Chuyển đổi nghiệp vụ kho"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3"
        >
          <div
            role="tablist"
            aria-label="Nghiệp vụ nhập và kiểm kê"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "imports"}
              onClick={() => setActiveTab("imports")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-body text-label-lg transition-colors cursor-pointer ${
                activeTab === "imports"
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              <Truck className="w-[18px] h-[18px]" />
              <span>Phiếu nhập hàng (QL-12)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "stocktake"}
              onClick={() => setActiveTab("stocktake")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-body text-label-lg transition-colors cursor-pointer ${
                activeTab === "stocktake"
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              <ClipboardCheck className="w-[18px] h-[18px]" />
              <span>Kiểm kê &amp; Đối soát (QL-13)</span>
            </button>
          </div>

          {activeTab === "imports" ? (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-60">
                <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm mã phiếu, nhà cung cấp..."
                  aria-label="Tìm kiếm phiếu nhập"
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "all" | ReceiptStatus)
                }
                aria-label="Lọc trạng thái phiếu"
                className="py-2 pl-3 pr-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="completed">Đã nhập kho</option>
                <option value="pending">Chờ giao</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>
          ) : null}
        </section>

        {activeTab === "imports" ? (
          <PurchaseReceiptsTab
            receipts={filteredReceipts}
            onApprove={handleApproveReceipt}
          />
        ) : (
          <StocktakeTab
            items={stocktakeItems}
            onUpdateItem={updateStocktakeItem}
            onFinalize={() =>
              showToast(
                "Đã chốt phiếu kiểm kê #KK-2026-12 & cập nhật tồn kho thực tế.",
              )
            }
          />
        )}
      </main>

      <ImportReceiptModal
        key={importModalOpen ? "open-import" : "closed-import"}
        open={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onCreate={handleCreateReceipt}
      />

      <ToastBanner message={toast} />
    </>
  );
}
