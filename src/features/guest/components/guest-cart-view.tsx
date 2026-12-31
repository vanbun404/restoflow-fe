"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";

export function GuestCartView() {
  const {
    guestName,
    cart,
    cartNote,
    setCartNote,
    cartCount,
    cartSubtotal,
    cartVat,
    cartTotal,
    updateCartQty,
    removeCartItem,
  } = useGuest();

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href={ROUTES.GUEST.MENU}
            aria-label="Quay lại thực đơn"
            className="w-9 h-9 rounded-lg hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-headline text-title-lg text-light-on-surface truncate">
              Giỏ hàng · {GUEST_TABLE_INFO.tableName}
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              Phiên {GUEST_TABLE_INFO.sessionCode} · {guestName || "Minh Anh"} &amp; nhóm
            </p>
          </div>
        </div>

        <Link
          href={ROUTES.GUEST.MENU}
          className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-primary-container text-light-on-primary-container font-body text-label-md font-medium"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm món</span>
        </Link>
      </header>

      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        {cart.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-10 h-10" />}
            title="Giỏ hàng đang trống"
            description="Quay lại thực đơn để chọn món ăn và đồ uống cho bàn của bạn."
          />
        ) : (
          <>
            <section className="flex flex-col gap-3">
              {cart.map((item) => (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm flex items-center gap-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover shrink-0 bg-light-surface-container"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-body text-title-md text-light-on-surface font-semibold truncate">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeCartItem(item.id)}
                        aria-label={`Xóa ${item.name}`}
                        className="text-light-outline hover:text-on-danger-container cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {item.optionSummary}
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <span className="font-headline text-title-md text-light-primary font-semibold tabular-nums">
                        {formatVnd(item.unitPrice * item.qty)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -1)}
                          aria-label={`Giảm ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-body text-title-md font-semibold tabular-nums w-4 text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, 1)}
                          aria-label={`Tăng ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            {/* General Note */}
            <section>
              <label
                htmlFor="guest-cart-note"
                className="block font-body text-title-md text-light-on-surface font-semibold mb-1.5"
              >
                Ghi chú chung cho đơn
              </label>
              <input
                id="guest-cart-note"
                type="text"
                value={cartNote}
                onChange={(e) => setCartNote(e.target.value)}
                placeholder="VD: Mang đồ uống ra trước giúp mình nhé..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </section>

            {/* Summary */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between font-body text-body-md">
                <span className="text-light-on-surface-variant">
                  Tạm tính ({cartCount} món)
                </span>
                <span className="font-medium text-light-on-surface tabular-nums">
                  {formatVnd(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between font-body text-body-md">
                <span className="text-light-on-surface-variant">
                  Thuế VAT (8%)
                </span>
                <span className="text-light-on-surface tabular-nums">
                  {formatVnd(cartVat)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-light-outline-variant">
                <span className="font-headline text-title-lg text-light-on-surface">
                  Tổng cộng
                </span>
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  {formatVnd(cartTotal)}
                </span>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Bottom CTA */}
      <div className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant p-4 sm:rounded-b-2xl">
        {cart.length > 0 ? (
          <Link
            href={ROUTES.GUEST.CONFIRM}
            className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium flex items-center justify-between hover:opacity-90 transition-opacity"
          >
            <span>Kiểm tra &amp; Đặt món</span>
            <span className="font-headline tabular-nums">
              {formatVnd(cartTotal)}
            </span>
          </Link>
        ) : (
          <Link
            href={ROUTES.GUEST.MENU}
            className="w-full py-3.5 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium flex items-center justify-center hover:opacity-90"
          >
            Quay về thực đơn
          </Link>
        )}
      </div>
    </>
  );
}
