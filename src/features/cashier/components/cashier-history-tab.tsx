"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { formatVnd } from "@/utils/format";
import { PAYMENT_METHOD_LABELS } from "../constants/cashier.constants";
import type { PaidInvoiceRecord } from "../types/cashier.types";

interface CashierHistoryTabProps {
  records: PaidInvoiceRecord[];
  onReprint: (record: PaidInvoiceRecord) => void;
}

export function CashierHistoryTab({
  records,
  onReprint,
}: CashierHistoryTabProps) {
  const [query, setQuery] = useState("");

  const filtered = records.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.code.toLowerCase().includes(q) ||
      item.tableName.toLowerCase().includes(q) ||
      PAYMENT_METHOD_LABELS[item.method].toLowerCase().includes(q)
    );
  });

  return (
    <section
      aria-label="Lịch sử hóa đơn"
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Lịch sử hóa đơn trong ca (TN-06)
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            Tìm kiếm, lọc và in lại hóa đơn đã thanh toán
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm mã HĐ, số bàn..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-body text-label-md text-light-on-surface-variant">
              <th className="py-3 px-5 whitespace-nowrap">Mã hóa đơn</th>
              <th className="py-3 px-4 whitespace-nowrap">Bàn</th>
              <th className="py-3 px-4 whitespace-nowrap">Thời gian</th>
              <th className="py-3 px-4 whitespace-nowrap">Phương thức</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">
                Tổng tiền
              </th>
              <th className="py-3 px-4 whitespace-nowrap">Trạng thái</th>
              <th className="py-3 px-5 text-right whitespace-nowrap">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-10 px-4 text-center text-body-sm text-light-on-surface-variant"
                >
                  Không tìm thấy hóa đơn phù hợp với từ khóa &ldquo;{query}
                  &rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-light-surface-container-low transition-colors"
                >
                  <td className="py-3 px-5 font-mono text-mono-md whitespace-nowrap">
                    {item.code}
                  </td>
                  <td className="py-3 px-4 tabular-nums whitespace-nowrap">
                    {item.tableName}
                  </td>
                  <td className="py-3 px-4 tabular-nums whitespace-nowrap">
                    {item.paidAt}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {PAYMENT_METHOD_LABELS[item.method]}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold tabular-nums whitespace-nowrap">
                    {formatVnd(item.total)}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-success-container text-on-success-container text-label-sm">
                      {item.statusLabel}
                    </span>
                  </td>
                  <td className="py-3 px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onReprint(item)}
                      className="text-light-primary font-medium text-label-md hover:underline cursor-pointer"
                    >
                      In lại
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
