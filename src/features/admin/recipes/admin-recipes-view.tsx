"use client";

import { useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Package,
  Plus,
  RefreshCw,
  Save,
  ScrollText,
  Trash2,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import {
  EmptyState,
  KpiCard,
  StatusBadge,
  SwitchToggle,
  ToastBanner,
} from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import { formatVnd } from "@/utils/format";
import { RecipeDishSelector, RecipeThumb } from "./recipe-dish-selector";
import { RecipeIngredientModal } from "./recipe-ingredient-modal";
import { INITIAL_RECIPE_DISHES, calcDishCost } from "./recipes.mock";
import type { RecipeDish, RecipeIngredientLine } from "./recipes.types";

export function AdminRecipesView() {
  const [dishes, setDishes] = useState<RecipeDish[]>(INITIAL_RECIPE_DISHES);
  const [selectedDishId, setSelectedDishId] = useState<string>(
    INITIAL_RECIPE_DISHES[0].id,
  );
  const [ingModalOpen, setIngModalOpen] = useState(false);
  const { toast, showToast } = useToast();

  const selectedDish =
    dishes.find((d) => d.id === selectedDishId) ?? dishes[0];

  const configuredCount = dishes.filter((d) => d.ingredients.length > 0).length;
  const missingCount = dishes.length - configuredCount;
  const avgCostPct = (() => {
    const withRecipe = dishes.filter(
      (d) => d.ingredients.length > 0 && d.sellPrice > 0,
    );
    if (withRecipe.length === 0) return "0,0";
    const sumPct = withRecipe.reduce(
      (acc, d) => acc + (calcDishCost(d) / d.sellPrice) * 100,
      0,
    );
    return (sumPct / withRecipe.length).toFixed(1).replace(".", ",");
  })();

  const totalCost = selectedDish ? calcDishCost(selectedDish) : 0;
  const margin = selectedDish ? selectedDish.sellPrice - totalCost : 0;
  const costPct =
    selectedDish && selectedDish.sellPrice > 0
      ? (totalCost / selectedDish.sellPrice) * 100
      : 0;
  const marginPct = 100 - costPct;

  function handleAddIngredient(added: RecipeIngredientLine) {
    if (!selectedDish) return;
    setDishes((prev) =>
      prev.map((d) => {
        if (d.id !== selectedDish.id) return d;
        const existingIdx = d.ingredients.findIndex((i) => i.sku === added.sku);
        if (existingIdx !== -1) {
          const updated = d.ingredients.map((ing, idx) =>
            idx === existingIdx ? { ...ing, qty: ing.qty + added.qty } : ing,
          );
          return { ...d, autoDeduct: true, ingredients: updated };
        }
        return {
          ...d,
          autoDeduct: true,
          ingredients: [...d.ingredients, added],
        };
      }),
    );
    setIngModalOpen(false);
    showToast(`Đã thêm ${added.name} vào công thức.`);
  }

  return (
    <>
      <AdminPageHeader
        title="Công thức món & Định lượng"
        subtitle="Thứ Ba, 29/12/2026 · Tự động trừ kho nguyên liệu khi bếp xác nhận"
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                showToast("Đã đồng bộ đơn giá nhập bình quân từ kho.")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <RefreshCw className="w-[18px] h-[18px]" />
              <span>Đồng bộ giá vốn</span>
            </button>
            <button
              type="button"
              onClick={() => setIngModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span>Thêm nguyên liệu</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Tổng quan định lượng công thức"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <KpiCard
            label="Đã có công thức"
            value={`${configuredCount} / ${dishes.length}`}
            subtext={`${((configuredCount / Math.max(dishes.length, 1)) * 100).toFixed(1).replace(".", ",")}% thực đơn đã định lượng`}
            icon={<ScrollText className="w-[18px] h-[18px]" />}
            iconTone="primary"
          />
          <KpiCard
            label="Chưa gắn công thức"
            value={missingCount}
            subtext="Cần bổ sung để tự động trừ kho"
            subtextTone="warning"
            icon={<AlertTriangle className="w-[18px] h-[18px]" />}
            iconTone="warning"
          />
          <KpiCard
            label="Giá vốn trung bình"
            value={`${avgCostPct}%`}
            subtext="Đạt mục tiêu định mức ≤ 35%"
            subtextTone="success"
            icon={<BarChart3 className="w-[18px] h-[18px]" />}
            iconTone="success"
          />
          <KpiCard
            label="Nguyên liệu liên kết"
            value={64}
            subtext="Đồng bộ tồn kho chi nhánh Q.1"
            icon={<Package className="w-[18px] h-[18px]" />}
            iconTone="neutral"
          />
        </section>

        <section
          aria-label="Thiết lập công thức món ăn"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <RecipeDishSelector
            dishes={dishes}
            selectedDishId={selectedDish?.id}
            onSelectDish={setSelectedDishId}
          />

          {selectedDish ? (
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 shadow-sm flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <RecipeThumb
                      src={selectedDish.image}
                      alt={selectedDish.name}
                      size="lg"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-headline text-headline-md text-light-on-surface truncate">
                          {selectedDish.name}
                        </h2>
                        <span className="font-mono text-mono-md text-light-outline">
                          {selectedDish.sku}
                        </span>
                        <StatusBadge tone="neutral">
                          {selectedDish.category}
                        </StatusBadge>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                        Định mức cho{" "}
                        <span className="font-medium text-light-on-surface">
                          1 phần bán ra
                        </span>{" "}
                        · Tự động trừ kho nguyên liệu
                      </p>
                    </div>
                  </div>

                  <SwitchToggle
                    checked={selectedDish.autoDeduct}
                    onChange={(next) =>
                      setDishes((prev) =>
                        prev.map((d) =>
                          d.id === selectedDish.id
                            ? { ...d, autoDeduct: next }
                            : d,
                        ),
                      )
                    }
                    ariaLabel="Bật tự động trừ kho"
                    label="Trừ kho tự động"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-light-outline-variant">
                  <div className="p-3 rounded-lg bg-light-surface-container-low">
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Giá bán thực đơn
                    </p>
                    <p className="font-headline text-title-lg text-light-on-surface tabular-nums mt-0.5">
                      {formatVnd(selectedDish.sellPrice)}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-light-surface-container-low">
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Giá vốn định lượng
                    </p>
                    <p className="font-headline text-title-lg text-light-on-surface tabular-nums mt-0.5">
                      {formatVnd(totalCost)}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-success-container/60">
                    <p className="font-body text-label-sm text-on-success-container">
                      Lợi nhuận gộp ước tính
                    </p>
                    <p className="font-headline text-title-lg text-on-success-container tabular-nums mt-0.5">
                      {formatVnd(margin)} (
                      {marginPct.toFixed(1).replace(".", ",")}%)
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-body-sm font-body mb-1.5">
                    <span className="text-light-on-surface-variant">
                      Tỷ lệ giá vốn:{" "}
                      <strong className="text-light-on-surface tabular-nums">
                        {costPct.toFixed(1).replace(".", ",")}%
                      </strong>{" "}
                      (Mục tiêu ≤ 35%)
                    </span>
                    <span className="text-on-success-container tabular-nums">
                      Biên gộp: {marginPct.toFixed(1).replace(".", ",")}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden flex">
                    <div
                      className={`h-full transition-all ${
                        costPct > 35 ? "bg-warning" : "bg-light-primary"
                      }`}
                      style={{ width: `${Math.min(costPct, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      Thành phần nguyên liệu
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Điều chỉnh định lượng trực tiếp để tính giá vốn và mức trừ
                      kho.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIngModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-body text-label-md transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Thêm nguyên liệu</span>
                  </button>
                </div>

                {selectedDish.ingredients.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                        <tr>
                          <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[164px]">
                            Nguyên liệu
                          </th>
                          <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[128px]">
                            Định lượng / phần
                          </th>
                          <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[112px]">
                            Đơn giá nhập
                          </th>
                          <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[124px] whitespace-nowrap">
                            Thành tiền vốn
                          </th>
                          <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[56px]">
                            Xóa
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        {selectedDish.ingredients.map((ing, idx) => (
                          <tr
                            key={`${ing.sku}-${idx}`}
                            className="hover:bg-light-surface-container-low transition-colors"
                          >
                            <td className="px-4 py-3">
                              <p className="font-body text-title-md text-light-on-surface">
                                {ing.name}
                              </p>
                              <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 flex items-center gap-2">
                                <span className="font-mono text-mono-md text-light-outline">
                                  {ing.sku}
                                </span>
                                <span>· Tồn kho: {ing.stock}</span>
                              </p>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <input
                                  type="number"
                                  min={1}
                                  step={1}
                                  value={ing.qty}
                                  onChange={(e) => {
                                    const nextQty = Math.max(
                                      0,
                                      Number(e.target.value) || 0,
                                    );
                                    setDishes((prev) =>
                                      prev.map((d) =>
                                        d.id === selectedDish.id
                                          ? {
                                              ...d,
                                              ingredients: d.ingredients.map(
                                                (item, i) =>
                                                  i === idx
                                                    ? { ...item, qty: nextQty }
                                                    : item,
                                              ),
                                            }
                                          : d,
                                      ),
                                    );
                                  }}
                                  aria-label={`Định lượng ${ing.name}`}
                                  className="w-24 py-1.5 px-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums text-right focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                                />
                                <span className="font-body text-body-sm text-light-on-surface-variant">
                                  {ing.unit}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right font-body text-body-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                              {ing.unitLabel}
                            </td>
                            <td className="px-4 py-3 text-right font-body text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                              {formatVnd(ing.qty * ing.unitPrice)}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  setDishes((prev) =>
                                    prev.map((d) =>
                                      d.id === selectedDish.id
                                        ? {
                                            ...d,
                                            ingredients: d.ingredients.filter(
                                              (_, i) => i !== idx,
                                            ),
                                          }
                                        : d,
                                    ),
                                  )
                                }
                                aria-label={`Xóa ${ing.name}`}
                                className="p-1.5 rounded-lg text-light-on-surface-variant hover:bg-danger-container hover:text-on-danger-container transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-[17px] h-[17px]" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState
                    icon={<ScrollText className="w-9 h-9" />}
                    title="Món này chưa có công thức định lượng"
                    description="Thêm nguyên liệu để hệ thống tính giá vốn và tự động trừ kho khi bán."
                    action={
                      <button
                        type="button"
                        onClick={() => setIngModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
                      >
                        <Plus className="w-[18px] h-[18px]" />
                        <span>Bắt đầu gắn nguyên liệu</span>
                      </button>
                    }
                  />
                )}

                <div className="px-5 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {selectedDish.ingredients.length > 0
                      ? `Hệ thống sẽ trừ tổng cộng ${selectedDish.ingredients.length} nguyên liệu từ kho chi nhánh Q.1 cho mỗi phần bán ra.`
                      : "Chưa có nguyên liệu nào được gắn cho món này."}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `Đã lưu công thức & cập nhật giá vốn cho ${selectedDish.name}.`,
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Save className="w-[18px] h-[18px]" />
                    <span>Lưu công thức</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </main>

      <RecipeIngredientModal
        key={ingModalOpen ? "open-ing" : "closed-ing"}
        open={ingModalOpen}
        onClose={() => setIngModalOpen(false)}
        onAdd={handleAddIngredient}
      />

      <ToastBanner message={toast} />
    </>
  );
}
