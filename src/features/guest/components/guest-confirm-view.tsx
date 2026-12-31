"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, FileText, Send, Utensils } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";

export function GuestConfirmView() {
  const router = useRouter();
  const {
    cart,
    cartNote,
    cartCount,
    cartSubtotal,
    cartVat,
    cartTotal,
    submitCartToKitchen,
  } = useGuest();

  function handleConfirm() {
    submitCartToKitchen();
    router.push(ROUTES.GUEST.ORDERS);
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2">
          <Link
            href={ROUTES.GUEST.CART}
            aria-label="Quay lại giỏ hàng"
            className="w-9 h-9 rounded-lg hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-headline text-title-lg text-light-on-surface">
            Xác nhận đặt món
          </h1>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-medium">
          {GUEST_TABLE_INFO.tableName}
        </span>
      </header>

      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        {/* Table & ETA Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-body text-title-md text-light-on-surface font-semibold">
              <Utensils className="w-4 h-4 text-light-primary" />
              {GUEST_TABLE_INFO.tableName} · {GUEST_TABLE_INFO.zone}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant">
              {GUEST_TABLE_INFO.sessionCode}
            </span>
          </div>

          <div className="rounded-lg bg-info-container text-on-info-container px-3 py-2 flex items-center justify-between text-body-sm font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              Thời gian chế biến dự kiến
            </span>
            <span className="font-semibold">15–20 phút</span>
          </div>
        </section>

        {/* Items List */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-md text-light-on-surface">
              Danh sách món gửi bếp ({cartCount})
            </h2>
            <Link
              href={ROUTES.GUEST.CART}
              className="font-body text-label-md text-light-primary font-medium hover:underline"
            >
              Chỉnh sửa
            </Link>
          </div>

          <div className="divide-y divide-light-outline-variant">
            {cart.map((item) => (
              <div
                key={item.id}
                className="py-2.5 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-body text-title-md text-light-on-surface font-medium">
                    {item.qty}x {item.name}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                    {item.optionSummary}
                  </p>
                </div>
                <span className="font-body text-title-md text-light-on-surface font-semibold tabular-nums shrink-0">
                  {formatVnd(item.unitPrice * item.qty)}
                </span>
              </div>
            ))}
          </div>

          {cartNote.trim() ? (
            <div className="bg-light-surface-container-low rounded-lg px-3 py-2 flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
              <FileText className="w-4 h-4 shrink-0" />
              <span>Ghi chú: &ldquo;{cartNote}&rdquo;</span>
            </div>
          ) : null}
        </section>

        {/* Payment Summary */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between font-body text-body-md">
            <span className="text-light-on-surface-variant">Tạm tính</span>
            <span className="text-light-on-surface tabular-nums">
              {formatVnd(cartSubtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between font-body text-body-md">
            <span className="text-light-on-surface-variant">Thuế VAT (8%)</span>
            <span className="text-light-on-surface tabular-nums">
              {formatVnd(cartVat)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-2.5 border-t border-light-outline-variant">
            <span className="font-headline text-title-lg text-light-on-surface">
              Tổng tạm tính
            </span>
            <span className="font-headline text-headline-md text-light-primary tabular-nums">
              {formatVnd(cartTotal)}
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant pt-1">
            Bạn có thể gọi thêm món bất cứ lúc nào và thanh toán sau khi dùng
            bữa xong.
          </p>
        </section>
      </main>

      <div className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant p-4 sm:rounded-b-2xl">
        <button
          type="button"
          disabled={cart.length === 0}
          onClick={handleConfirm}
          className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-45 cursor-pointer"
        >
          <Send className="w-[18px] h-[18px]" />
          <span>Xác nhận &amp; Gửi xuống bếp</span>
        </button>
      </div>
    </>
  );
}
