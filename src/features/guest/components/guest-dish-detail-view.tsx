"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, Flame, Minus, Plus } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import { GUEST_DISHES, GUEST_TABLE_INFO } from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";

export function GuestDishDetailView({ dishId }: { dishId: string }) {
  const router = useRouter();
  const { addConfiguredDish } = useGuest();

  const dish = GUEST_DISHES.find((d) => d.id === dishId) ?? GUEST_DISHES[0];
  const [selectedReq, setSelectedReq] = useState<string>(
    dish.requiredOptions?.[0]?.id ?? "",
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);

  const reqChoice = dish.requiredOptions?.find((o) => o.id === selectedReq);
  const addonsExtra = (dish.addons ?? [])
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.extraPrice, 0);

  const unitPrice = dish.price + (reqChoice?.extraPrice ?? 0) + addonsExtra;
  const totalPrice = unitPrice * qty;

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function appendQuickNote(text: string) {
    setNote((prev) => (prev.trim() ? `${prev.trim()}, ${text}` : text));
  }

  function handleAddToCart() {
    const parts: string[] = [];
    if (reqChoice) parts.push(reqChoice.label.split(" (")[0]);
    for (const addon of dish.addons ?? []) {
      if (selectedAddons.includes(addon.id)) parts.push(addon.label);
    }
    if (note.trim()) parts.push(note.trim());

    addConfiguredDish(dish, qty, unitPrice, parts.join(" · "));
    router.push(ROUTES.GUEST.MENU);
  }

  return (
    <>
      {/* Hero Dish Image */}
      <div className="relative h-56 w-full bg-light-surface-container shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover"
        />
        <Link
          href={ROUTES.GUEST.MENU}
          aria-label="Quay lại thực đơn"
          className="absolute top-3 left-3 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface flex items-center justify-center shadow-sm hover:bg-light-surface-container-lowest"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full font-body text-label-sm font-medium shadow-sm ${
            dish.available
              ? "bg-success-container text-on-success-container"
              : "bg-danger-container text-on-danger-container"
          }`}
        >
          ● {dish.available ? "Còn món" : "Tạm hết"} ·{" "}
          {GUEST_TABLE_INFO.tableName}
        </span>
      </div>

      {/* Scrollable Dish Info */}
      <main className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              {dish.name}
            </h1>
            {dish.isBestSeller ? (
              <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-body text-label-sm font-medium">
                <Flame className="w-3.5 h-3.5" />
                Bán chạy
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-3 mt-1.5">
            <span className="font-headline text-title-lg text-light-primary font-semibold tabular-nums">
              {formatVnd(dish.price)}
            </span>
            <span className="inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant">
              <Clock className="w-3.5 h-3.5" />
              {dish.prepTimeLabel}
            </span>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant mt-2 leading-relaxed">
            {dish.fullDesc}
          </p>
        </div>

        {/* Ingredients */}
        <section>
          <h2 className="font-body text-title-md text-light-on-surface font-semibold mb-2">
            Thành phần chính
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {dish.ingredients.map((ing) => (
              <span
                key={ing}
                className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface"
              >
                {ing}
              </span>
            ))}
          </div>
        </section>

        {/* Required Option Group */}
        {dish.requiredOptions && dish.requiredOptions.length > 0 ? (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-body text-title-md text-light-on-surface font-semibold">
                {dish.requiredOptionTitle}
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-body text-[11px] font-medium">
                Bắt buộc · Chọn 1
              </span>
            </div>

            {dish.requiredOptions.map((opt) => (
              <label
                key={opt.id}
                className="flex items-center justify-between gap-2 py-1 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5 font-body text-body-md text-light-on-surface">
                  <input
                    type="radio"
                    name="required-opt"
                    checked={selectedReq === opt.id}
                    onChange={() => setSelectedReq(opt.id)}
                    className="w-4 h-4 accent-light-primary"
                  />
                  {opt.label}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  +{formatVnd(opt.extraPrice)}
                </span>
              </label>
            ))}
          </section>
        ) : null}

        {/* Optional Addons */}
        {dish.addons && dish.addons.length > 0 ? (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-body text-title-md text-light-on-surface font-semibold">
                Món ăn kèm thêm
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Tùy chọn
              </span>
            </div>

            {dish.addons.map((addon) => (
              <label
                key={addon.id}
                className="flex items-center justify-between gap-2 py-1 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5 font-body text-body-md text-light-on-surface">
                  <input
                    type="checkbox"
                    checked={selectedAddons.includes(addon.id)}
                    onChange={() => toggleAddon(addon.id)}
                    className="w-4 h-4 accent-light-primary rounded"
                  />
                  {addon.label}
                </span>
                <span className="font-body text-body-sm text-light-primary font-medium tabular-nums">
                  +{formatVnd(addon.extraPrice)}
                </span>
              </label>
            ))}
          </section>
        ) : null}

        {/* Kitchen Note */}
        <section className="flex flex-col gap-2">
          <h2 className="font-body text-title-md text-light-on-surface font-semibold">
            Ghi chú cho bếp
          </h2>
          {dish.quickNotes && dish.quickNotes.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {dish.quickNotes.map((qNote) => (
                <button
                  key={qNote}
                  type="button"
                  onClick={() => appendQuickNote(qNote)}
                  className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-body text-label-sm text-light-on-surface hover:border-light-primary cursor-pointer"
                >
                  {qNote}
                </button>
              ))}
            </div>
          ) : null}
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Nhập yêu cầu đặc biệt cho đầu bếp (không bắt buộc)..."
            className="w-full px-3 py-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </section>
      </main>

      {/* Sticky Add-To-Cart Footer */}
      <div className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant p-4 flex items-center gap-3 sm:rounded-b-2xl">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setQty((prev) => Math.max(1, prev - 1))}
            aria-label="Giảm số lượng"
            className="w-9 h-9 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface flex items-center justify-center cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-body text-title-md font-semibold tabular-nums w-6 text-center">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((prev) => prev + 1)}
            aria-label="Tăng số lượng"
            className="w-9 h-9 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          disabled={!dish.available}
          onClick={handleAddToCart}
          className="flex-1 py-3 px-4 rounded-xl bg-light-primary text-light-on-primary font-body text-label-lg font-medium hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer tabular-nums"
        >
          {dish.available
            ? `Thêm vào giỏ · ${formatVnd(totalPrice)}`
            : "Món tạm hết hàng"}
        </button>
      </div>
    </>
  );
}
