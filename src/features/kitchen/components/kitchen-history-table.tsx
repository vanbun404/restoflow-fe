"use client";

import { KITCHEN_STATION_LABELS } from "../constants/kitchen.constants";
import type { KitchenHistoryRecord } from "../types/kitchen.types";

interface KitchenHistoryTableProps {
  records: KitchenHistoryRecord[];
}

export function KitchenHistoryTable({ records }: KitchenHistoryTableProps) {
  const avgMinutes =
    records.length > 0
      ? (
          records.reduce((sum, item) => sum + item.prepMinutes, 0) /
          records.length
        )
          .toFixed(1)
          .replace(".", ",")
      : "0";

  return (
    <section
      aria-label="Lịch sử chế biến"
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Lịch sử chế biến ca tối (BP-04)
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
            Thống kê các món đã hoàn thành và thời gian xử lý
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface font-body text-label-md tabular-nums">
          Trung bình: {avgMinutes} phút/món
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-body text-label-md text-light-on-surface-variant">
              <th className="py-3 px-4 whitespace-nowrap">Mã đơn</th>
              <th className="py-3 px-4 whitespace-nowrap">Bàn</th>
              <th className="py-3 px-4 min-w-[200px]">Món ăn / Đồ uống</th>
              <th className="py-3 px-4 whitespace-nowrap">Khu vực</th>
              <th className="py-3 px-4 whitespace-nowrap">Thời gian làm</th>
              <th className="py-3 px-4 whitespace-nowrap">Hoàn thành</th>
              <th className="py-3 px-4 whitespace-nowrap">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface">
            {records.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-10 px-4 text-center text-body-sm text-light-on-surface-variant"
                >
                  Chưa có bản ghi lịch sử nào trong khu vực đã chọn.
                </td>
              </tr>
            ) : (
              records.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-light-surface-container-low transition-colors"
                >
                  <td className="py-3 px-4 font-mono text-mono-md whitespace-nowrap">
                    {item.orderCode}
                  </td>
                  <td className="py-3 px-4 tabular-nums whitespace-nowrap">
                    {item.tableName}
                  </td>
                  <td className="py-3 px-4 font-medium">{item.dishTitle}</td>
                  <td className="py-3 px-4 text-light-on-surface-variant whitespace-nowrap">
                    {KITCHEN_STATION_LABELS[item.station]}
                  </td>
                  <td className="py-3 px-4 tabular-nums whitespace-nowrap">
                    {item.prepMinutes} phút
                  </td>
                  <td className="py-3 px-4 tabular-nums whitespace-nowrap">
                    {item.completedAt}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-success-container text-on-success-container text-label-sm">
                      {item.statusLabel}
                    </span>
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
