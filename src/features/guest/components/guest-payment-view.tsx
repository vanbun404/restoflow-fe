"use client";

import { useRouter } from "next/navigation";
import { Banknote, QrCode } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";
import { GuestBottomNav, GuestMainHeader } from "./guest-app-shell";

export function GuestPaymentView() {
  const router = useRouter();
  const {
    orders,
    orderSubtotal,
    orderVat,
    orderTotal,
    paymentMethod,
    setPaymentMethod,
  } = useGuest();

  const totalItemsCount = orders.reduce((sum, o) => sum + o.qty, 0);

  function handlePay() {
    if (paymentMethod === "vietqr") {
      router.push(ROUTES.GUEST.PAYMENT_QR);
    } else {
      router.push(`${ROUTES.GUEST.PAYMENT_RESULT}?status=pending_cash`);
    }
  }

  return (
    <>
      <GuestMainHeader showAiShortcut={false} />

      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Hóa đơn &amp; Thanh toán
          </h1>
          <span className="font-mono text-mono-md text-light-on-surface-variant">
            {GUEST_TABLE_INFO.invoiceCode}
          </span>
        </div>

        {/* Invoice Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-md text-light-on-surface">
              Chi tiết hóa đơn ({totalItemsCount} món)
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-body text-[11px] font-medium">
              ● Chờ thanh toán
            </span>
          </div>

          <div className="divide-y divide-light-outline-variant">
            {orders.map((item) => (
              <div
                key={item.id}
                className="py-2.5 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-body text-title-md text-light-on-surface font-medium">
                    {item.qty}x {item.name}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 truncate">
                    {item.optionSummary}
                  </p>
                </div>
                <span className="font-body text-title-md text-light-on-surface font-semibold tabular-nums shrink-0">
                  {formatVnd(item.unitPrice * item.qty)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-light-outline-variant flex flex-col gap-1.5">
            <div className="flex items-center justify-between font-body text-body-md">
              <span className="text-light-on-surface-variant">Tạm tính</span>
              <span className="text-light-on-surface tabular-nums">
                {formatVnd(orderSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between font-body text-body-md">
              <span className="text-light-on-surface-variant">
                Thuế VAT (8%)
              </span>
              <span className="text-light-on-surface tabular-nums">
                {formatVnd(orderVat)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
              <span className="font-headline text-title-lg text-light-on-surface">
                Tổng thanh toán
              </span>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {formatVnd(orderTotal)}
              </span>
            </div>
          </div>
        </section>

        {/* Payment Method Selection */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-headline text-title-md text-light-on-surface">
            Chọn phương thức thanh toán
          </h2>

          <label
            className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-colors ${
              paymentMethod === "vietqr"
                ? "bg-light-surface-container-lowest border-2 border-light-primary"
                : "bg-light-surface-container-lowest border-light-outline-variant"
            }`}
          >
            <input
              type="radio"
              name="pay-method"
              checked={paymentMethod === "vietqr"}
              onChange={() => setPaymentMethod("vietqr")}
              className="w-4 h-4 accent-light-primary shrink-0"
            />
            <div className="w-10 h-10 rounded-xl bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
              <QrCode className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="font-body text-title-md text-light-on-surface font-semibold">
                Chuyển khoản VietQR
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Quét mã QR ngân hàng · Xác nhận tự động
              </p>
            </div>
          </label>

          <label
            className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-colors ${
              paymentMethod === "cash"
                ? "bg-light-surface-container-lowest border-2 border-light-primary"
                : "bg-light-surface-container-lowest border-light-outline-variant"
            }`}
          >
            <input
              type="radio"
              name="pay-method"
              checked={paymentMethod === "cash"}
              onChange={() => setPaymentMethod("cash")}
              className="w-4 h-4 accent-light-primary shrink-0"
            />
            <div className="w-10 h-10 rounded-xl bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center shrink-0">
              <Banknote className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="font-body text-title-md text-light-on-surface font-semibold">
                Tiền mặt tại bàn / quầy
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Gọi thu ngân đến bàn hoặc thanh toán tại quầy
              </p>
            </div>
          </label>
        </section>

        {/* Primary Pay CTA */}
        <button
          type="button"
          onClick={handlePay}
          className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium flex items-center justify-between hover:opacity-90 transition-opacity cursor-pointer"
        >
          <span>
            {paymentMethod === "vietqr"
              ? "Thanh toán bằng VietQR"
              : "Gọi thu ngân thanh toán tiền mặt"}
          </span>
          <span className="font-headline tabular-nums">
            {formatVnd(orderTotal)}
          </span>
        </button>
      </main>

      <GuestBottomNav />
    </>
  );
}
