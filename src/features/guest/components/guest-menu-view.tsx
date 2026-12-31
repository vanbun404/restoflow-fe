"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import {
  GUEST_CATEGORY_TABS,
  GUEST_DISHES,
} from "../constants/guest.constants";
import { useGuest } from "../context/guest-provider";
import type { GuestDishCategoryFilter } from "../types/guest.types";
import { GuestBottomNav, GuestMainHeader } from "./guest-app-shell";

export function GuestMenuView() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    addQuickDish,
    updateCartQty,
  } = useGuest();

  const [category, setCategory] = useState<GuestDishCategoryFilter>("all");
  const [search, setSearch] = useState("");

  const filteredDishes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GUEST_DISHES.filter((dish) => {
      const matchCat = category === "all" || dish.category === category;
      const matchSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.shortDesc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [category, search]);

  const availableCount = GUEST_DISHES.filter((d) => d.available).length;
  const soldOutCount = GUEST_DISHES.length - availableCount;

  return (
    <>
      <GuestMainHeader />

      <main className="flex-1 px-4 pt-4 pb-28 flex flex-col gap-4">
        {/* Search & Filter Link */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm món ăn, đồ uống..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
          <Link
            href={ROUTES.GUEST.SEARCH}
            aria-label="Tìm kiếm và lọc nâng cao"
            title="Bộ lọc nâng cao"
            className="w-11 h-11 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface flex items-center justify-center shrink-0 hover:bg-light-surface-container-low"
          >
            <SlidersHorizontal className="w-[19px] h-[19px]" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {GUEST_CATEGORY_TABS.map((tab) => {
            const active = category === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setCategory(tab.key)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                  active
                    ? "bg-light-primary text-light-on-primary font-medium"
                    : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant"
                }`}
              >
                {tab.key === "all"
                  ? `${tab.label} (${GUEST_DISHES.length})`
                  : tab.label}
              </button>
            );
          })}
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Thực đơn hôm nay
          </h1>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {availableCount} còn món · {soldOutCount} tạm hết
          </span>
        </div>

        {/* Dish Cards */}
        <section aria-label="Danh sách thực đơn" className="flex flex-col gap-3">
          {filteredDishes.map((dish) => {
            const cartEntry = cart.find((c) => c.dishId === dish.id);
            const qty = cart
              .filter((c) => c.dishId === dish.id)
              .reduce((sum, c) => sum + c.qty, 0);

            return (
              <article
                key={dish.id}
                className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-3 shadow-sm flex gap-3 ${
                  !dish.available ? "opacity-75" : ""
                }`}
              >
                <Link
                  href={ROUTES.GUEST.DISH_DETAIL(dish.id)}
                  className="shrink-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-24 h-24 rounded-xl object-cover bg-light-surface-container"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={ROUTES.GUEST.DISH_DETAIL(dish.id)}
                        className="font-body text-title-md text-light-on-surface font-semibold leading-snug hover:text-light-primary"
                      >
                        {dish.name}
                      </Link>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-full font-body text-[11px] font-medium ${
                          dish.available
                            ? "bg-success-container text-on-success-container"
                            : "bg-danger-container text-on-danger-container"
                        }`}
                      >
                        ● {dish.available ? "Còn món" : "Hết món"}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2 mt-0.5">
                      {dish.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-title-md text-light-primary font-semibold tabular-nums">
                      {formatVnd(dish.price)}
                    </span>

                    {!dish.available ? (
                      <span className="px-3 py-1.5 rounded-lg bg-light-surface-container text-light-on-surface-variant font-body text-label-sm">
                        Tạm hết
                      </span>
                    ) : qty > 0 && cartEntry ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartQty(cartEntry.id, -1)}
                          aria-label={`Giảm ${dish.name}`}
                          className="w-7 h-7 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-body text-title-md font-semibold tabular-nums w-4 text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(cartEntry.id, 1)}
                          aria-label={`Tăng ${dish.name}`}
                          className="w-7 h-7 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addQuickDish(dish)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-sm font-medium hover:opacity-90 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Thêm</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* Floating Cart Bar */}
      {cartCount > 0 ? (
        <div className="sticky bottom-[68px] z-20 px-4 pb-2">
          <Link
            href={ROUTES.GUEST.CART}
            className="w-full py-3 px-4 rounded-xl bg-light-primary text-light-on-primary shadow-lg flex items-center justify-between gap-2 hover:opacity-95 transition-opacity"
          >
            <span className="inline-flex items-center gap-2 font-body text-label-lg font-medium">
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span>Giỏ hàng · {cartCount} món</span>
            </span>
            <span className="inline-flex items-center gap-1 font-headline text-title-md font-semibold tabular-nums">
              {formatVnd(cartSubtotal)}
              <ChevronRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      ) : null}

      <GuestBottomNav />
    </>
  );
}
