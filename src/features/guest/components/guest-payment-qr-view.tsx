"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CircleCheck, Clock, Copy } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";

const ACCOUNT_NUMBER = "1028 4592 8899";
const TRANSFER_NOTE = "RESTOFLOW INV1042 B08";

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")} : ${String(s).padStart(2, "0")}`;
}

export function GuestPaymentQrView() {
  const router = useRouter();
  const { orderTotal, showToast } = useGuest();
  const [secondsLeft, setSecondsLeft] = useState(9 * 60 + 45);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  async function handleCopy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Đã sao chép ${label}`);
    } catch {
      showToast(`Đã chọn ${label}: ${value}`);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2">
          <Link
            href={ROUTES.GUEST.PAYMENT}
            aria-label="Quay lại hóa đơn"
            className="w-9 h-9 rounded-lg hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-headline text-title-lg text-light-on-surface">
            Thanh toán VietQR
          </h1>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-medium">
          {GUEST_TABLE_INFO.tableName}
        </span>
      </header>

      <main className="flex-1 px-4 pt-4 pb-6 flex flex-col gap-4">
        {/* Waiting Banner */}
        <div className="rounded-xl bg-info-container text-on-info-container px-4 py-2.5 flex items-center justify-between text-body-sm font-medium">
          <span className="inline-flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Đang chờ chuyển khoản
          </span>
          <span className="font-mono text-mono-md font-semibold tabular-nums">
            {formatCountdown(secondsLeft)}
          </span>
        </div>

        {/* QR Code Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 shadow-sm flex flex-col items-center gap-3 text-center">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Mở ứng dụng ngân hàng hoặc ví điện tử để quét mã
          </p>

          {/* Clean Deterministic VietQR SVG */}
          <div className="p-4 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant">
            <svg
              viewBox="0 0 120 120"
              className="w-48 h-48 text-light-on-surface"
              role="img"
              aria-label="Mã VietQR thanh toán RestoFlow"
            >
              <rect width="120" height="120" fill="#FFFFFF" />
              <rect x="8" y="8" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
              <rect x="16" y="16" width="12" height="12" rx="1.5" fill="currentColor" />
              <rect x="84" y="8" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
              <rect x="92" y="16" width="12" height="12" rx="1.5" fill="currentColor" />
              <rect x="8" y="84" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
              <rect x="16" y="92" width="12" height="12" rx="1.5" fill="currentColor" />
              <rect x="46" y="10" width="8" height="8" fill="currentColor" />
              <rect x="62" y="10" width="8" height="16" fill="currentColor" />
              <rect x="46" y="26" width="8" height="14" fill="currentColor" />
              <rect x="10" y="48" width="14" height="8" fill="currentColor" />
              <rect x="30" y="48" width="16" height="8" fill="currentColor" />
              <rect x="54" y="46" width="14" height="14" fill="#166534" rx="2" />
              <rect x="76" y="48" width="14" height="8" fill="currentColor" />
              <rect x="98" y="48" width="12" height="16" fill="currentColor" />
              <rect x="14" y="64" width="10" height="10" fill="currentColor" />
              <rect x="34" y="64" width="12" height="12" fill="currentColor" />
              <rect x="58" y="68" width="12" height="12" fill="currentColor" />
              <rect x="78" y="66" width="10" height="18" fill="currentColor" />
              <rect x="48" y="88" width="14" height="8" fill="currentColor" />
              <rect x="70" y="90" width="16" height="8" fill="currentColor" />
              <rect x="96" y="84" width="14" height="14" fill="currentColor" />
              <rect x="52" y="102" width="16" height="10" fill="currentColor" />
              <rect x="82" y="104" width="10" height="8" fill="currentColor" />
              <rect x="100" y="104" width="10" height="8" fill="currentColor" />
            </svg>
          </div>

          <div>
            <p className="font-headline text-headline-lg text-light-primary tabular-nums">
              {formatVnd(orderTotal)}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Hóa đơn {GUEST_TABLE_INFO.invoiceCode} · {GUEST_TABLE_INFO.tableName}
            </p>
          </div>
        </section>

        {/* Bank Transfer Details */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-title-md text-light-on-surface">
            Thông tin chuyển khoản
          </h2>

          <div className="flex items-center justify-between text-body-md">
            <span className="text-light-on-surface-variant">Ngân hàng</span>
            <span className="font-semibold text-light-on-surface">
              Vietcombank (VCB)
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Số tài khoản
              </p>
              <p className="font-mono text-mono-md text-light-on-surface font-medium mt-0.5">
                {ACCOUNT_NUMBER}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(ACCOUNT_NUMBER, "số tài khoản")}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-label-sm text-light-on-surface hover:bg-light-surface-container cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              Sao chép
            </button>
          </div>

          <div className="flex items-center justify-between text-body-md">
            <span className="text-light-on-surface-variant">Chủ tài khoản</span>
            <span className="font-semibold text-light-on-surface">
              CONG TY TNHH RESTOFLOW
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant">
            <div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Nội dung chuyển khoản
              </p>
              <p className="font-mono text-mono-md text-light-primary font-semibold mt-0.5">
                {TRANSFER_NOTE}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(TRANSFER_NOTE, "nội dung chuyển khoản")}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-label-sm text-light-on-surface hover:bg-light-surface-container cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              Sao chép
            </button>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={() =>
              router.push(`${ROUTES.GUEST.PAYMENT_RESULT}?status=success`)
            }
            className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
          >
            <CircleCheck className="w-[18px] h-[18px]" />
            <span>Tôi đã chuyển khoản</span>
          </button>

          <button
            type="button"
            onClick={() =>
              router.push(`${ROUTES.GUEST.PAYMENT_RESULT}?status=pending_cash`)
            }
            className="w-full py-3 px-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-label-lg font-medium hover:bg-light-surface-container-low cursor-pointer"
          >
            Đổi sang thanh toán tiền mặt
          </button>
        </div>
      </main>
    </>
  );
}
