"use client";

import { StatusBadge } from "@/components/ui";
import type { AuditLogItem } from "./settings.types";

interface AuditLogsTabProps {
  logs: AuditLogItem[];
}

export function AuditLogsTab({ logs }: AuditLogsTabProps) {
  return (
    <section aria-label="Nhật ký thao tác hệ thống">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Lịch sử thao tác hệ thống
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          Hiển thị {logs.length} bản ghi
        </p>
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[144px]">
                  Thời gian
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[176px]">
                  Nhân sự thực hiện
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[136px]">
                  Phân hệ
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[280px]">
                  Chi tiết thao tác
                </th>
                <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[116px]">
                  Mức độ
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {logs.map((log) => (
                <tr
                  key={log.id}
                  className="hover:bg-light-surface-container-low transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                    {log.time}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-body text-title-md text-light-on-surface">
                      {log.user}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {log.role}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge tone="neutral">{log.module}</StatusBadge>
                  </td>
                  <td className="px-4 py-3 font-body text-body-md text-light-on-surface">
                    {log.detail}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      tone={
                        log.level === "info"
                          ? "info"
                          : log.level === "warning"
                            ? "warning"
                            : "danger"
                      }
                      dot
                    >
                      {log.level === "info"
                        ? "Thông tin"
                        : log.level === "warning"
                          ? "Quan trọng"
                          : "Cảnh báo"}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
