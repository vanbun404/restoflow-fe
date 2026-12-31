"use client";

import { useState } from "react";
import Link from "next/link";
import { BellRing } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { useStaff } from "../context/staff-provider";
import type { StaffRequestState } from "../types/staff.types";
import { StaffMainChrome } from "./staff-app-shell";

type RequestFilter = "all" | StaffRequestState;

export function StaffRequestsView() {
  const { requests, advanceSupportRequest } = useStaff();
  const [filter, setFilter] = useState<RequestFilter>("all");

  const pendingCount = requests.filter((r) => r.state === "pending").length;
  const progressCount = requests.filter((r) => r.state === "progress").length;
  const doneCount = requests.filter((r) => r.state === "done").length;

  const filtered =
    filter === "all" ? requests : requests.filter((r) => r.state === filter);

  return (
    <StaffMainChrome>
      <div>
        <h1 className="font-headline text-headline-md text-light-on-surface">
          Yêu cầu hỗ trợ
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Tiếp nhận gọi nhân viên, tư vấn &amp; hối món từ bàn
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
        {(
          [
            { key: "all", label: `Tất cả (${requests.length})` },
            { key: "pending", label: `Chờ tiếp nhận (${pendingCount})` },
            { key: "progress", label: `Đang xử lý (${progressCount})` },
            { key: "done", label: `Đã xong (${doneCount})` },
          ] as const
        ).map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                active
                  ? "bg-light-primary text-light-on-primary font-medium"
                  : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Requests List */}
      <section aria-label="Danh sách yêu cầu" className="flex flex-col gap-3">
        {filtered.length === 0 ? (
          <EmptyState
            icon={<BellRing className="w-8 h-8" />}
            title="Không có yêu cầu nào"
            description="Tất cả yêu cầu hỗ trợ trong mục này đã được xử lý."
          />
        ) : (
          filtered.map((req) => {
            const isUrgentPending = req.state === "pending" && req.urgent;
            const isDone = req.state === "done";

            return (
              <article
                key={req.id}
                className={`rounded-xl p-3.5 shadow-sm flex flex-col gap-2.5 border ${
                  isDone
                    ? "bg-light-surface-container-low border-light-outline-variant"
                    : isUrgentPending
                      ? "bg-light-surface-container-lowest border-danger"
                      : "bg-light-surface-container-lowest border-light-outline-variant"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded font-body text-label-sm font-semibold tabular-nums ${
                        isDone
                          ? "bg-light-surface-container text-light-on-surface-variant"
                          : isUrgentPending
                            ? "bg-danger-container text-on-danger-container"
                            : "bg-light-primary-container text-light-on-primary-container"
                      }`}
                    >
                      {req.tableName}
                    </span>

                    <span
                      className={`px-2 py-0.5 rounded-full font-body text-label-sm ${
                        isDone
                          ? "bg-success-container text-on-success-container"
                          : req.state === "progress" || req.type === "consult"
                            ? "bg-info-container text-on-info-container"
                            : isUrgentPending
                              ? "bg-danger-container text-on-danger-container"
                              : "bg-warning-container text-on-warning-container"
                      }`}
                    >
                      {req.badgeLabel}
                    </span>
                  </div>
                  <span className="font-body text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                    {req.timeAgo}
                  </span>
                </div>

                <div>
                  <p className="font-body text-title-md text-light-on-surface font-medium">
                    {req.title}
                  </p>
                  {!isDone ? (
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {req.description}
                    </p>
                  ) : null}
                </div>

                {req.state === "pending" ? (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => advanceSupportRequest(req.id, "progress")}
                      className={`flex-1 py-2 px-3 rounded-lg font-body text-label-md font-medium hover:opacity-90 cursor-pointer ${
                        req.type === "consult"
                          ? "bg-light-primary-container text-light-on-primary-container"
                          : "bg-light-primary text-light-on-primary"
                      }`}
                    >
                      {req.type === "rush"
                        ? "Báo bếp & Tiếp nhận"
                        : req.type === "call"
                          ? "Tiếp nhận ngay"
                          : "Tiếp nhận"}
                    </button>

                    {req.type === "rush" ? (
                      <Link
                        href={ROUTES.STAFF.TABLE_DETAIL(req.tableId)}
                        className="py-2 px-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-md hover:bg-light-surface-container"
                      >
                        Xem bàn
                      </Link>
                    ) : req.type === "consult" ? (
                      <Link
                        href={`${ROUTES.STAFF.ORDER}?table=${req.tableId}`}
                        className="py-2 px-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-md hover:bg-light-surface-container"
                      >
                        Đặt món hộ
                      </Link>
                    ) : null}
                  </div>
                ) : req.state === "progress" ? (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => advanceSupportRequest(req.id, "done")}
                      className="flex-1 py-2 px-3 rounded-lg bg-success-container text-on-success-container font-body text-label-md font-medium hover:opacity-90 cursor-pointer"
                    >
                      Đánh dấu hoàn tất
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })
        )}
      </section>
    </StaffMainChrome>
  );
}
