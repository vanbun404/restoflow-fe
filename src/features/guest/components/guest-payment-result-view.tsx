"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CircleCheck,
  CircleX,
  Clock,
  UtensilsCrossed,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";
import type { GuestPaymentResultStatus } from "../types/guest.types";

const RESULT_TABS: { key: GuestPaymentResultStatus; label: string }[] = [
  { key: "success", label: "Thành công" },
  { key: "pending_cash", label: "Chờ thu ngân" },
  { key: "reconcile", label: "Cần đối soát" },
  { key: "failed", label: "Thất bại" },
];

export function GuestPaymentResultView() {
  const searchParams = useSearchParams();
  const { guestName, orderTotal } = useGuest();

  const paramStatus = searchParams.get("status") as GuestPaymentResultStatus | null;
  const initialStatus: GuestPaymentResultStatus =
    paramStatus && RESULT_TABS.some((t) => t.key === paramStatus)
      ? paramStatus
      : "success";

  const [status, setStatus] = useState<GuestPaymentResultStatus>(initialStatus);

  const configMap: Record<
    GuestPaymentResultStatus,
    {
      title: string;
      desc: string;
      methodLabel: string;
      iconWrap: string;
      icon: typeof CircleCheck;
    }
  > = {
    success: {
      title: "Thanh toán thành công",
      desc: `Cảm ơn ${guestName || "Minh Anh"} đã dùng bữa tại RestoFlow ${GUEST_TABLE_INFO.branch}. Hẹn gặp lại bạn!`,
      methodLabel: "Chuyển khoản VietQR",
      iconWrap: "bg-success-container text-on-success-container",
      icon: CircleCheck,
    },
    pending_cash: {
      title: "Đang chờ thu ngân xác nhận",
      desc: `Nhân viên thu ngân sẽ tới ${GUEST_TABLE_INFO.tableName} để thu tiền mặt và xuất hóa đơn cho bạn.`,
      methodLabel: "Tiền mặt tại bàn",
      iconWrap: "bg-warning-container text-on-warning-container",
      icon: Clock,
    },
    reconcile: {
      title: "Giao dịch đang cần đối soát",
      desc: "Số tiền chuyển khoản chưa khớp hoàn toàn hoặc ngân hàng chậm phản hồi. Thu ngân đã nhận thông báo để hỗ trợ ngay.",
      methodLabel: "Chuyển khoản VietQR",
      iconWrap: "bg-info-container text-on-info-container",
      icon: AlertTriangle,
    },
    failed: {
      title: "Thanh toán chưa hoàn tất",
      desc: "Mã QR đã hết hiệu lực hoặc giao dịch bị hủy. Bạn có thể thử quét lại hoặc đổi sang thanh toán tiền mặt.",
      methodLabel: "Chuyển khoản VietQR",
      iconWrap: "bg-danger-container text-on-danger-container",
      icon: CircleX,
    },
  };

  const current = configMap[status];
  const StatusIcon = current.icon;

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <h1 className="font-headline text-title-lg text-light-on-surface">
          Kết quả thanh toán
        </h1>
        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-medium">
          {GUEST_TABLE_INFO.tableName}
        </span>
      </header>

      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        {/* Status Preview Switcher (matching KH-12 mockup) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {RESULT_TABS.map((tab) => {
            const active = status === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatus(tab.key)}
                className={`shrink-0 px-3 py-1 rounded-full font-body text-label-sm transition-colors cursor-pointer ${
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

        {/* Result Hero Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 shadow-sm flex flex-col items-center text-center gap-3">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center ${current.iconWrap}`}
          >
            <StatusIcon className="w-7 h-7" />
          </div>

          <h2 className="font-headline text-headline-md text-light-on-surface">
            {current.title}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
            {current.desc}
          </p>
          <p className="font-headline text-headline-lg text-light-primary tabular-nums pt-1">
            {formatVnd(orderTotal)}
          </p>
        </section>

        {/* Transaction Info Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-2.5">
          <div className="flex items-center justify-between font-body text-body-md">
            <span className="text-light-on-surface-variant">Mã giao dịch</span>
            <span className="font-mono text-mono-md text-light-on-surface">
              TXN-8849201
            </span>
          </div>
          <div className="flex items-center justify-between font-body text-body-md">
            <span className="text-light-on-surface-variant">Hóa đơn</span>
            <span className="font-semibold text-light-on-surface">
              {GUEST_TABLE_INFO.invoiceCode} · {GUEST_TABLE_INFO.tableName}
            </span>
          </div>
          <div className="flex items-center justify-between font-body text-body-md">
            <span className="text-light-on-surface-variant">Phương thức</span>
            <span className="font-semibold text-light-on-surface">
              {current.methodLabel}
            </span>
          </div>
          <div className="flex items-center justify-between font-body text-body-md">
            <span className="text-light-on-surface-variant">Thời gian</span>
            <span className="text-light-on-surface tabular-nums">
              29/12/2026 · 18:42
            </span>
          </div>
        </section>
      </main>

      <div className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant p-4 sm:rounded-b-2xl">
        <Link
          href={status === "failed" ? ROUTES.GUEST.PAYMENT : ROUTES.GUEST.MENU}
          className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium inline-flex items-center justify-center gap-2 hover:opacity-90"
        >
          <UtensilsCrossed className="w-[18px] h-[18px]" />
          <span>
            {status === "failed"
              ? "Thử thanh toán lại"
              : "Quay về trang thực đơn"}
          </span>
        </Link>
      </div>
    </>
  );
}
