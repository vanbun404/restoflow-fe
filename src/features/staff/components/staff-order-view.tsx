"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Minus, Plus, Search } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/features/auth";
import { formatVnd } from "@/utils/format";
import {
  STAFF_MENU_CATEGORIES,
  STAFF_MENU_DISHES,
} from "../constants/staff.constants";
import { useStaff } from "../context/staff-provider";
import type { StaffMenuCategoryFilter } from "../types/staff.types";

const INITIAL_QUANTITIES: Record<string, number> = {
  "m-1": 1,
  "m-3": 1,
  "m-5": 1,
};

export function StaffOrderView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { tables, submitAssistedOrder, showToast } = useStaff();

  const initialTableId = searchParams.get("table");
  const defaultTableId =
    tables.find((t) => t.id === initialTableId)?.id ?? "ban-08";

  const [selectedTableId, setSelectedTableId] =
    useState<string>(defaultTableId);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<StaffMenuCategoryFilter>("all");
  const [quantities, setQuantities] =
    useState<Record<string, number>>(INITIAL_QUANTITIES);
  const [orderNote, setOrderNote] = useState("");

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STAFF_MENU_DISHES.filter((dish) => {
      const matchCat = category === "all" || dish.category === category;
      const matchName = !q || dish.name.toLowerCase().includes(q);
      return matchCat && matchName;
    });
  }, [category, searchQuery]);

  const { totalCount, totalAmount } = useMemo(() => {
    let count = 0;
    let amount = 0;
    for (const dish of STAFF_MENU_DISHES) {
      const qty = quantities[dish.id] ?? 0;
      count += qty;
      amount += qty * dish.price;
    }
    return { totalCount: count, totalAmount: amount };
  }, [quantities]);

  function changeQty(dishId: string, delta: number) {
    setQuantities((prev) => ({
      ...prev,
      [dishId]: Math.max(0, (prev[dishId] ?? 0) + delta),
    }));
  }

  function handleSubmit() {
    const chosen = STAFF_MENU_DISHES.filter(
      (dish) => (quantities[dish.id] ?? 0) > 0,
    ).map((dish) => ({ dish, qty: quantities[dish.id] ?? 0 }));

    if (chosen.length === 0) {
      showToast("Vui lòng chọn ít nhất 1 món trước khi gửi xuống bếp.");
      return;
    }

    submitAssistedOrder(selectedTableId, chosen, orderNote);
    router.push(ROUTES.STAFF.TABLE_DETAIL(selectedTableId));
  }

  const staffName = user?.displayName ?? "Minh Anh";

  return (
    <>
      {/* Contextual Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-2 sm:rounded-t-2xl">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href={ROUTES.STAFF.TABLE_DETAIL(selectedTableId)}
            aria-label="Quay lại chi tiết bàn"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-light-surface-container-low text-light-on-surface shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-headline text-title-lg text-light-on-surface truncate">
              Đặt món thay khách
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              Phục vụ: {staffName}
            </p>
          </div>
        </div>

        <select
          aria-label="Chọn bàn đặt món"
          value={selectedTableId}
          onChange={(e) => setSelectedTableId(e.target.value)}
          className="rounded-lg bg-light-primary-container text-light-on-primary-container border-0 font-body text-label-md font-medium py-1.5 px-2.5 focus:outline-none focus:ring-2 focus:ring-light-primary max-w-[150px]"
        >
          {tables.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} ({t.guestCount > 0 ? `${t.guestCount} khách` : "Trống"})
            </option>
          ))}
        </select>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 pb-28 flex flex-col gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm nhanh món ăn, đồ uống..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {STAFF_MENU_CATEGORIES.map((cat) => {
            const active = category === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                className={`shrink-0 px-3 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                  active
                    ? "bg-light-primary text-light-on-primary font-medium"
                    : "bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant"
                }`}
              >
                {cat.key === "all"
                  ? `${cat.label} (${STAFF_MENU_DISHES.length})`
                  : cat.label}
              </button>
            );
          })}
        </div>

        {/* Menu Items List */}
        <section aria-label="Danh sách món ăn" className="flex flex-col gap-2.5">
          {filteredDishes.map((dish) => {
            const qty = quantities[dish.id] ?? 0;
            return (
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
                  <p className="font-body text-title-md text-light-on-surface font-medium truncate">
                    {dish.name}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {dish.subtitle}
                  </p>
                  <p className="font-body text-title-md text-light-primary font-semibold tabular-nums mt-0.5">
                    {formatVnd(dish.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => changeQty(dish.id, -1)}
                    aria-label={`Giảm ${dish.name}`}
                    className="w-8 h-8 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-body text-title-md font-semibold tabular-nums w-5 text-center">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeQty(dish.id, 1)}
                    aria-label={`Tăng ${dish.name}`}
                    className="w-8 h-8 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center hover:opacity-90 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Staff Order Note */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 shadow-sm">
          <label
            htmlFor="staff-order-note"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Ghi chú cho bếp / bar
          </label>
          <input
            id="staff-order-note"
            type="text"
            value={orderNote}
            onChange={(e) => setOrderNote(e.target.value)}
            placeholder="VD: Khách dị ứng đậu phộng, lên món khai vị trước..."
            className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </section>
      </main>

      {/* Sticky Bottom Summary Bar */}
      <div className="sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant p-4 flex items-center justify-between gap-3 sm:rounded-b-2xl">
        <div>
          <p className="font-body text-label-sm text-light-on-surface-variant tabular-nums">
            Đã chọn {totalCount} món
          </p>
          <p className="font-headline text-title-lg text-light-on-surface tabular-nums">
            {formatVnd(totalAmount)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          Gửi xuống bếp
        </button>
      </div>
    </>
  );
}
