"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, X } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { ROUTES } from "@/constants/routes";
import { formatVnd } from "@/utils/format";
import {
  GUEST_CATEGORY_TABS,
  GUEST_DISHES,
} from "../constants/guest.constants";
import type { GuestDishCategoryFilter } from "../types/guest.types";

type PriceRange = "all" | "under70" | "mid" | "over250";

const PRICE_RANGES: { key: PriceRange; label: string }[] = [
  { key: "all", label: "Mọi mức giá" },
  { key: "under70", label: "Dưới 70.000 đ" },
  { key: "mid", label: "70k – 250k" },
  { key: "over250", label: "Trên 250k" },
];

export function GuestSearchView() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GuestDishCategoryFilter>("all");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUEST_DISHES.filter((dish) => {
      const matchCat = category === "all" || dish.category === category;
      const matchAvail = !onlyAvailable || dish.available;
      const matchPrice =
        priceRange === "all"
          ? true
          : priceRange === "under70"
            ? dish.price < 70000
            : priceRange === "mid"
              ? dish.price >= 70000 && dish.price <= 250000
              : dish.price > 250000;
      const matchQuery =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.ingredients.some((i) => i.toLowerCase().includes(q));
      return matchCat && matchAvail && matchPrice && matchQuery;
    });
  }, [query, category, priceRange, onlyAvailable]);

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setPriceRange("all");
    setOnlyAvailable(false);
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center gap-2 sm:rounded-t-2xl">
        <Link
          href={ROUTES.GUEST.MENU}
          aria-label="Quay lại thực đơn"
          className="w-9 h-9 rounded-lg hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="relative flex-1">
          <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên món, nguyên liệu..."
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Xóa từ khóa"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 pb-8 flex flex-col gap-4">
        {/* Category filter */}
        <div>
          <p className="font-body text-label-md text-light-on-surface-variant mb-2">
            Loại món
          </p>
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {GUEST_CATEGORY_TABS.map((tab) => {
              const active = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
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
        </div>

        {/* Price range filter */}
        <div>
          <p className="font-body text-label-md text-light-on-surface-variant mb-2">
            Khoảng giá
          </p>
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {PRICE_RANGES.map((range) => {
              const active = priceRange === range.key;
              return (
                <button
                  key={range.key}
                  type="button"
                  onClick={() => setPriceRange(range.key)}
                  className={`shrink-0 px-3 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                    active
                      ? "bg-light-primary-container text-light-on-primary-container font-medium"
                      : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant"
                  }`}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Available toggle + Reset */}
        <div className="flex items-center justify-between pt-1">
          <label className="inline-flex items-center gap-2 font-body text-body-md text-light-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="w-4 h-4 accent-light-primary rounded"
            />
            <span>Chỉ hiện món đang còn</span>
          </label>
          <button
            type="button"
            onClick={resetFilters}
            className="font-body text-label-md text-light-primary font-medium hover:underline cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant">
          <h1 className="font-headline text-title-lg text-light-on-surface">
            Kết quả tìm kiếm
          </h1>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {results.length} món phù hợp
          </span>
        </div>

        {results.length === 0 ? (
          <EmptyState
            icon={<Search className="w-8 h-8" />}
            title="Không tìm thấy món phù hợp"
            description="Thử thay đổi khoảng giá hoặc từ khóa tìm kiếm."
          />
        ) : (
          <div className="flex flex-col gap-2.5">
            {results.map((dish) => (
              <div
                key={dish.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm flex items-center gap-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-16 h-16 rounded-lg object-cover shrink-0 bg-light-surface-container"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-body text-title-md text-light-on-surface font-semibold truncate">
                      {dish.name}
                    </p>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-full font-body text-[11px] font-medium ${
                        dish.available
                          ? "bg-success-container text-on-success-container"
                          : "bg-danger-container text-on-danger-container"
                      }`}
                    >
                      ● {dish.available ? "Còn" : "Hết"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="font-headline text-title-md text-light-primary font-semibold tabular-nums">
                      {formatVnd(dish.price)}
                    </span>
                    {dish.available ? (
                      <Link
                        href={ROUTES.GUEST.DISH_DETAIL(dish.id)}
                        className="px-3 py-1 rounded-lg bg-light-primary-container text-light-on-primary-container font-body text-label-sm font-medium hover:opacity-90"
                      >
                        Chi tiết
                      </Link>
                    ) : (
                      <span className="px-3 py-1 rounded-lg bg-light-surface-container text-light-on-surface-variant font-body text-label-sm">
                        Tạm hết
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
