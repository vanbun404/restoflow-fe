"use client";

import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { useStaff } from "../context/staff-provider";

interface StaffTableDetailViewProps {
  tableId: string;
}

export function StaffTableDetailView({ tableId }: StaffTableDetailViewProps) {
  const {
    tables,
    markTableItemDelivered,
    remindKitchen,
    requestTableCheckout,
  } = useStaff();

  const table = tables.find((t) => t.id === tableId) ?? tables[5] ?? tables[0];
  const readyCount = table.items.filter((i) => i.status === "ready").length;

  return (
    <>
      {/* Contextual Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href={ROUTES.STAFF.TABLES}
            aria-label="Quay lại sơ đồ bàn"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-light-surface-container-low text-light-on-surface shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-headline text-title-lg text-light-on-surface truncate">
                {table.name} · {table.zoneLabel}
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm shrink-0">
                {table.badgeLabel}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              Phiên {table.sessionCode ?? "#RF-Mới"} · Vào lúc{" "}
              {table.openedAt ?? "Vừa mở"}
            </p>
          </div>
        </div>

        <Link
          href={`${ROUTES.STAFF.ORDER}?table=${table.id}`}
          className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-primary-container text-light-on-primary-container font-body text-label-md font-medium hover:opacity-90"
        >
          <Plus className="w-4 h-4" />
          <span>Đặt món</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        {/* Session Summary Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-light-on-surface-variant">
              Thông tin phiên khách
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant">
              {table.sessionCode ?? "#RF-1042"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline-variant">
            <div>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Số khách
              </p>
              <p className="font-body text-title-md text-light-on-surface font-semibold mt-0.5 tabular-nums">
                {table.guestCount || table.seats} người
              </p>
            </div>
            <div>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Thời gian
              </p>
              <p className="font-body text-title-md text-light-on-surface font-semibold mt-0.5 tabular-nums">
                {table.minutesElapsed} phút
              </p>
            </div>
            <div className="text-right">
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Tạm tính
              </p>
              <p className="font-body text-title-md text-light-primary font-semibold mt-0.5 tabular-nums">
                {formatVnd(table.totalAmount)}
              </p>
            </div>
          </div>
        </section>

        {/* Order Progress */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Tiến độ đơn hàng ({table.items.length} món)
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Cập nhật vừa xong
            </span>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="px-4 py-2.5 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                {table.orderRoundLabel ?? "Lượt #1"}
              </span>
              {readyCount > 0 ? (
                <span className="px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-body text-label-sm font-medium">
                  {readyCount} món sẵn sàng
                </span>
              ) : (
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Đang theo dõi
                </span>
              )}
            </div>

            {table.items.length === 0 ? (
              <div className="p-6 text-center font-body text-body-sm text-light-on-surface-variant">
                Bàn chưa có món nào. Bấm &ldquo;Đặt món thay khách&rdquo; bên
                dưới để tạo đơn.
              </div>
            ) : (
              <div className="divide-y divide-light-outline-variant">
                {table.items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-body text-title-md text-light-on-surface font-semibold">
                        {item.qty}x {item.name}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                        {item.subtitle}
                      </p>
                      {item.status === "ready" ? (
                        <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-success-container text-on-success-container font-body text-label-sm font-medium">
                          Sẵn sàng giao
                        </span>
                      ) : item.status === "preparing" ? (
                        <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-warning-container text-on-warning-container font-body text-label-sm font-medium">
                          Đang chế biến
                        </span>
                      ) : null}
                    </div>

                    {item.status === "ready" ? (
                      <button
                        type="button"
                        onClick={() => markTableItemDelivered(table.id, item.id)}
                        className="shrink-0 px-3.5 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md font-medium hover:opacity-90 cursor-pointer"
                      >
                        Đã giao
                      </button>
                    ) : item.status === "preparing" ? (
                      <button
                        type="button"
                        onClick={() => remindKitchen(table.name, item.name)}
                        className="shrink-0 px-3.5 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-md hover:bg-light-surface-container cursor-pointer"
                      >
                        Hối món
                      </button>
                    ) : (
                      <span className="shrink-0 px-3 py-1.5 rounded-lg bg-light-surface-container text-light-on-surface-variant font-body text-label-sm">
                        Đã phục vụ
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Sticky Bottom Action Bar */}
      <div className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant p-4 grid grid-cols-2 gap-3 sm:rounded-b-2xl">
        <button
          type="button"
          onClick={() => requestTableCheckout(table.id)}
          className="py-2.5 px-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-label-lg font-medium hover:bg-light-surface-container cursor-pointer"
        >
          Gọi thanh toán
        </button>
        <Link
          href={`${ROUTES.STAFF.ORDER}?table=${table.id}`}
          className="py-2.5 px-4 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg font-medium text-center hover:opacity-90"
        >
          Đặt món thay khách
        </Link>
      </div>
    </>
  );
}
