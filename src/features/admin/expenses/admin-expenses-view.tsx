"use client";

import { useState } from "react";
import {
  Building2,
  Clock,
  Download,
  Plus,
  Search,
  Wallet,
  Zap,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import { KpiCard, StatusBadge, ToastBanner } from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import { formatVnd } from "@/utils/format";
import { ExpenseFormModal } from "./expense-form-modal";
import { EXPENSE_CATEGORIES, INITIAL_EXPENSES } from "./expenses.mock";
import type { ExpenseCategory, ExpenseRecord } from "./expenses.types";

export function AdminExpensesView() {
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(INITIAL_EXPENSES);
  const [activeCat, setActiveCat] = useState<"Tất cả" | ExpenseCategory>(
    "Tất cả",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "paid" | "pending">(
    "all",
  );
  const [modalOpen, setModalOpen] = useState(false);
  const { toast, showToast } = useToast();

  const totalAmount = expenses.reduce((sum, x) => sum + x.amount, 0);
  const fixedAmount = expenses
    .filter((x) => x.cat === "Mặt bằng" || x.cat === "Nhân sự")
    .reduce((sum, x) => sum + x.amount, 0);
  const variableAmount = totalAmount - fixedAmount;
  const pendingItems = expenses.filter((x) => x.status === "pending");
  const pendingSum = pendingItems.reduce((sum, x) => sum + x.amount, 0);

  const filteredExpenses = expenses.filter((x) => {
    const matchCat = activeCat === "Tất cả" || x.cat === activeCat;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      x.title.toLowerCase().includes(q) ||
      x.code.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || x.status === statusFilter;
    return matchCat && matchSearch && matchStatus;
  });

  function handleApprove(id: string) {
    setExpenses((prev) =>
      prev.map((x) => {
        if (x.id !== id) return x;
        showToast(`Đã duyệt chi khoản ${x.code} (${formatVnd(x.amount)}).`);
        return { ...x, status: "paid" };
      }),
    );
  }

  function handleAddExpense(
    payload: Omit<ExpenseRecord, "id" | "code" | "date">,
  ) {
    const nextNum = 1209 + (expenses.length - INITIAL_EXPENSES.length);
    const created: ExpenseRecord = {
      id: String(Date.now()),
      code: `#CP-${nextNum}`,
      date: "29/12/2026",
      ...payload,
    };
    setExpenses((prev) => [created, ...prev]);
    setModalOpen(false);
    showToast(`Đã thêm khoản chi "${created.title}".`);
  }

  return (
    <>
      <AdminPageHeader
        title="Chi phí vận hành"
        subtitle="Thứ Ba, 29/12/2026 · Chi nhánh Q.1 · Kỳ kế toán Tháng 12/2026"
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                showToast("Đã tổng hợp bảng kê chi phí vận hành tháng 12.")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <Download className="w-[18px] h-[18px]" />
              <span>Xuất bảng kê</span>
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span>Ghi nhận chi phí</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Tổng quan chi phí vận hành"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <KpiCard
            label="Tổng chi phí T12"
            value={formatVnd(totalAmount)}
            valueSize="md"
            subtext="23,5% trên doanh thu T12"
            icon={<Wallet className="w-[18px] h-[18px]" />}
            iconTone="primary"
          />
          <KpiCard
            label="Chi phí cố định"
            value={formatVnd(fixedAmount)}
            valueSize="md"
            subtext="Mặt bằng & quỹ lương T12"
            icon={<Building2 className="w-[18px] h-[18px]" />}
            iconTone="neutral"
          />
          <KpiCard
            label="Biến đổi & phát sinh"
            value={formatVnd(variableAmount)}
            valueSize="md"
            subtext="Điện nước, gas & bảo trì"
            icon={<Zap className="w-[18px] h-[18px]" />}
            iconTone="warning"
          />
          <KpiCard
            label="Khoản chờ duyệt chi"
            value={`${pendingItems.length} khoản`}
            valueSize="md"
            subtext={`Tổng ${formatVnd(pendingSum)} chờ duyệt`}
            subtextTone="info"
            icon={<Clock className="w-[18px] h-[18px]" />}
            iconTone="info"
          />
        </section>

        <section
          aria-label="Bộ lọc chi phí vận hành"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3"
        >
          <div
            role="tablist"
            aria-label="Phân loại chi phí"
            className="flex flex-wrap items-center gap-2"
          >
            {(["Tất cả", ...EXPENSE_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCat === cat}
                onClick={() => setActiveCat(cat)}
                className={`px-3.5 py-2 rounded-lg font-body text-label-lg transition-colors cursor-pointer ${
                  activeCat === cat
                    ? "bg-light-primary text-light-on-primary"
                    : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm khoản chi, mã..."
                aria-label="Tìm kiếm chi phí"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | "paid" | "pending")
              }
              aria-label="Lọc trạng thái chi"
              className="py-2 pl-3 pr-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="paid">Đã chi</option>
              <option value="pending">Chờ duyệt</option>
            </select>
          </div>
        </section>

        <section aria-label="Sổ chi tiết chi phí vận hành">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Danh sách khoản chi vận hành
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Hiển thị {filteredExpenses.length} khoản chi
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[128px]">
                      Mã &amp; Ngày
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[230px]">
                      Khoản chi &amp; Diễn giải
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[140px]">
                      Phân loại
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[132px]">
                      Số tiền
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[120px]">
                      Trạng thái
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[116px]">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {filteredExpenses.map((x) => (
                    <tr
                      key={x.id}
                      className="hover:bg-light-surface-container-low transition-colors"
                    >
                      <td className="px-4 py-3">
                        <p className="font-mono text-mono-md text-light-on-surface">
                          {x.code}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 tabular-nums">
                          {x.date}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-body text-title-md text-light-on-surface">
                          {x.title}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                          {x.note}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge tone="neutral">{x.cat}</StatusBadge>
                      </td>
                      <td className="px-4 py-3 text-right font-body text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {formatVnd(x.amount)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          tone={x.status === "paid" ? "success" : "info"}
                          dot
                        >
                          {x.status === "paid" ? "Đã chi" : "Chờ duyệt"}
                        </StatusBadge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {x.status === "pending" ? (
                          <button
                            type="button"
                            onClick={() => handleApprove(x.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md hover:opacity-90 whitespace-nowrap cursor-pointer"
                          >
                            Duyệt chi
                          </button>
                        ) : (
                          <span className="font-body text-body-sm text-light-outline">
                            Đã hạch toán
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <ExpenseFormModal
        key={modalOpen ? "open-exp" : "closed-exp"}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleAddExpense}
      />

      <ToastBanner message={toast} />
    </>
  );
}
