"use client";

import { useState } from "react";
import { Search, UtensilsCrossed } from "lucide-react";
import { StatusBadge } from "@/components/ui";
import { formatVnd } from "@/utils/format";
import { calcDishCost } from "./recipes.mock";
import type { RecipeDish } from "./recipes.types";

export function RecipeThumb({
  src,
  alt,
  size = "sm",
}: {
  src: string;
  alt: string;
  size?: "sm" | "lg";
}) {
  const [failed, setFailed] = useState(false);
  const dim = size === "lg" ? "w-16 h-16" : "w-12 h-12";

  if (!src || failed) {
    return (
      <div
        className={`${dim} rounded-lg bg-light-primary-container text-light-on-primary-container border border-light-outline-variant flex items-center justify-center shrink-0`}
      >
        <UtensilsCrossed className={size === "lg" ? "w-6 h-6" : "w-5 h-5"} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`${dim} rounded-lg object-cover border border-light-outline-variant shrink-0`}
    />
  );
}

interface RecipeDishSelectorProps {
  dishes: RecipeDish[];
  selectedDishId: string | undefined;
  onSelectDish: (id: string) => void;
}

export function RecipeDishSelector({
  dishes,
  selectedDishId,
  onSelectDish,
}: RecipeDishSelectorProps) {
  const [dishSearch, setDishSearch] = useState("");
  const [recipeFilter, setRecipeFilter] = useState<"all" | "has" | "missing">(
    "all",
  );

  const filteredDishes = dishes.filter((d) => {
    const q = dishSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.sku.toLowerCase().includes(q);
    if (recipeFilter === "has") return matchSearch && d.ingredients.length > 0;
    if (recipeFilter === "missing")
      return matchSearch && d.ingredients.length === 0;
    return matchSearch;
  });

  return (
    <div className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col">
      <div className="p-4 border-b border-light-outline-variant flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Chọn món ăn
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {filteredDishes.length} món
          </span>
        </div>

        <div className="relative">
          <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={dishSearch}
            onChange={(e) => setDishSearch(e.target.value)}
            placeholder="Tìm món ăn hoặc mã..."
            aria-label="Tìm món ăn"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { key: "all", label: "Tất cả" },
              { key: "has", label: "Đã định lượng" },
              { key: "missing", label: "Chưa có" },
            ] as const
          ).map((pill) => (
            <button
              key={pill.key}
              type="button"
              onClick={() => setRecipeFilter(pill.key)}
              className={`px-2.5 py-1 rounded-lg font-body text-label-sm transition-colors cursor-pointer ${
                recipeFilter === pill.key
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-light-outline-variant max-h-[620px] overflow-y-auto">
        {filteredDishes.map((d) => {
          const isSelected = d.id === selectedDishId;
          const dCost = calcDishCost(d);
          const dPct =
            d.sellPrice > 0
              ? ((dCost / d.sellPrice) * 100).toFixed(1).replace(".", ",")
              : "0,0";

          return (
            <button
              key={d.id}
              type="button"
              onClick={() => onSelectDish(d.id)}
              className={`w-full text-left p-3.5 flex items-center gap-3 transition-colors border-l-4 cursor-pointer ${
                isSelected
                  ? "bg-light-primary-container/40 border-l-light-primary"
                  : "hover:bg-light-surface-container-low border-l-transparent"
              }`}
            >
              <RecipeThumb src={d.image} alt={d.name} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-body text-title-md text-light-on-surface truncate">
                    {d.name}
                  </p>
                  <span className="font-mono text-mono-md text-light-outline shrink-0">
                    {d.sku}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1">
                  {d.ingredients.length > 0 ? (
                    <StatusBadge tone="neutral" className="tabular-nums">
                      {d.ingredients.length} NL · {dPct}%
                    </StatusBadge>
                  ) : (
                    <StatusBadge tone="warning">Chưa có</StatusBadge>
                  )}
                  <span className="font-body text-body-sm text-light-on-surface tabular-nums shrink-0">
                    {formatVnd(d.sellPrice)}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
