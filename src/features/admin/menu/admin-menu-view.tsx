"use client";

import { useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FolderPlus,
  Pencil,
  Plus,
  Search,
  Tags,
  UtensilsCrossed,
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
import { CategoryFormModal } from "./category-form-modal";
import { DishFormModal } from "./dish-form-modal";
import { INITIAL_MENU_CATEGORIES, INITIAL_MENU_DISHES } from "./menu.mock";
import type { AdminDish } from "./menu.types";

function DishThumb({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="w-12 h-12 rounded-lg bg-light-primary-container text-light-on-primary-container border border-light-outline-variant flex items-center justify-center shrink-0">
        <UtensilsCrossed className="w-5 h-5" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="w-12 h-12 rounded-lg object-cover border border-light-outline-variant shrink-0"
    />
  );
}

export function AdminMenuView() {
  const [categories, setCategories] = useState<string[]>(
    INITIAL_MENU_CATEGORIES,
  );
  const [dishes, setDishes] = useState<AdminDish[]>(INITIAL_MENU_DISHES);
  const [activeCategory, setActiveCategory] = useState<string>("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "selling" | "stopped" | "unavailable"
  >("all");

  const [dishModalOpen, setDishModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<AdminDish | null>(null);
  const [catModalOpen, setCatModalOpen] = useState(false);
  const { toast, showToast } = useToast();

  const sellingCount = dishes.filter((d) => d.selling).length;
  const unavailableCount = dishes.filter((d) => !d.available).length;
  const sellingPct =
    dishes.length > 0
      ? ((sellingCount / dishes.length) * 100).toFixed(1).replace(".", ",")
      : "0";

  const filteredDishes = dishes.filter((d) => {
    const matchCat =
      activeCategory === "Tất cả" || d.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.sku.toLowerCase().includes(q);
    if (!matchCat || !matchSearch) return false;
    if (statusFilter === "selling") return d.selling;
    if (statusFilter === "stopped") return !d.selling;
    if (statusFilter === "unavailable") return !d.available;
    return true;
  });

  function handleSaveDish(data: Omit<AdminDish, "id" | "image">) {
    const payload: AdminDish = {
      id: editingDish?.id ?? String(Date.now()),
      image: editingDish?.image ?? "",
      ...data,
    };

    if (editingDish) {
      setDishes((prev) =>
        prev.map((d) => (d.id === editingDish.id ? payload : d)),
      );
      showToast(`Đã cập nhật món "${payload.name}"`);
    } else {
      setDishes((prev) => [payload, ...prev]);
      showToast(`Đã thêm món mới "${payload.name}"`);
    }
    setDishModalOpen(false);
  }

  function handleCreateCategory(name: string) {
    if (!categories.includes(name)) {
      setCategories((prev) => [...prev, name]);
      showToast(`Đã thêm danh mục "${name}"`);
    }
    setCatModalOpen(false);
  }

  return (
    <>
      <AdminPageHeader
        title="Danh mục & Danh sách món ăn"
        subtitle={`Thứ Ba, 29/12/2026 · ${categories.length} danh mục · ${sellingCount} món đang mở bán`}
        actions={
          <>
            <button
              type="button"
              onClick={() => setCatModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <FolderPlus className="w-[18px] h-[18px]" />
              <span>Thêm danh mục</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingDish(null);
                setDishModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <Plus className="w-[18px] h-[18px]" />
              <span>Thêm món mới</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Tổng quan thực đơn"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <KpiCard
            label="Tổng số món"
            value={dishes.length}
            subtext="Đồng bộ QR menu & POS"
            icon={<BookOpen className="w-[18px] h-[18px]" />}
            iconTone="neutral"
          />
          <KpiCard
            label="Đang mở bán"
            value={sellingCount}
            subtext={`${sellingPct}% thực đơn đang phục vụ`}
            subtextTone="success"
            icon={<CheckCircle2 className="w-[18px] h-[18px]" />}
            iconTone="success"
          />
          <KpiCard
            label="Tạm hết khả dụng"
            value={unavailableCount}
            subtext="Cần bếp cập nhật nguyên liệu"
            subtextTone="warning"
            icon={<AlertTriangle className="w-[18px] h-[18px]" />}
            iconTone="warning"
          />
          <KpiCard
            label="Danh mục món"
            value={categories.length}
            subtext={categories.join(" · ")}
            icon={<Tags className="w-[18px] h-[18px]" />}
            iconTone="primary"
          />
        </section>

        <section
          aria-label="Quản lý danh mục và bộ lọc"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3"
        >
          <div
            role="tablist"
            aria-label="Danh mục món ăn"
            className="flex flex-wrap items-center gap-2"
          >
            {["Tất cả", ...categories].map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === "Tất cả"
                  ? dishes.length
                  : dishes.filter((d) => d.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-body text-label-lg transition-colors cursor-pointer ${
                    isActive
                      ? "bg-light-primary text-light-on-primary"
                      : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-label-sm tabular-nums ${
                      isActive
                        ? "bg-light-surface-container-lowest/20 text-light-on-primary"
                        : "bg-light-surface-container text-light-on-surface-variant"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên món, mã món..."
                aria-label="Tìm kiếm món ăn"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as
                    | "all"
                    | "selling"
                    | "stopped"
                    | "unavailable",
                )
              }
              aria-label="Lọc theo trạng thái"
              className="py-2 pl-3 pr-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="selling">Đang mở bán</option>
              <option value="stopped">Ngừng bán</option>
              <option value="unavailable">Hết khả dụng</option>
            </select>
          </div>
        </section>

        <section aria-label="Danh sách món ăn">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Danh sách món ăn
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Hiển thị {filteredDishes.length} món
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[280px]">
                      Món ăn
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[128px]">
                      Danh mục
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[120px]">
                      Giá bán
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[148px]">
                      Mở bán
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant min-w-[132px]">
                      Khả dụng
                    </th>
                    <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right min-w-[100px]">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {filteredDishes.map((dish) => (
                    <tr
                      key={dish.id}
                      className="hover:bg-light-surface-container-low transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-start gap-3">
                          <DishThumb src={dish.image} alt={dish.name} />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-body text-title-md text-light-on-surface truncate">
                                {dish.name}
                              </p>
                              <span className="font-mono text-mono-md text-light-outline shrink-0">
                                {dish.sku}
                              </span>
                            </div>
                            <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-1 mt-0.5">
                              {dish.description}
                            </p>
                            {dish.allergens.length > 0 ? (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {dish.allergens.map((a) => (
                                  <span
                                    key={a}
                                    className="inline-flex items-center px-2 py-0.5 rounded bg-light-surface-container-low text-light-on-surface-variant font-body text-label-sm"
                                  >
                                    Dị ứng: {a}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge tone="neutral">{dish.category}</StatusBadge>
                      </td>
                      <td className="px-4 py-3 text-right font-body text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {formatVnd(dish.price)}
                      </td>
                      <td className="px-4 py-3">
                        <SwitchToggle
                          checked={dish.selling}
                          onChange={(next) =>
                            setDishes((prev) =>
                              prev.map((d) =>
                                d.id === dish.id ? { ...d, selling: next } : d,
                              ),
                            )
                          }
                          ariaLabel={`Bật tắt mở bán ${dish.name}`}
                          label={dish.selling ? "Mở bán" : "Ngừng bán"}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setDishes((prev) =>
                              prev.map((d) =>
                                d.id === dish.id
                                  ? { ...d, available: !d.available }
                                  : d,
                              ),
                            )
                          }
                          className="cursor-pointer hover:opacity-85 transition-opacity"
                        >
                          <StatusBadge
                            tone={dish.available ? "success" : "warning"}
                            dot
                          >
                            {dish.available ? "Còn món" : "Hết món"}
                          </StatusBadge>
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingDish(dish);
                            setDishModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-body text-label-md transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Sửa</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredDishes.length === 0 ? (
              <EmptyState
                icon={<UtensilsCrossed className="w-9 h-9" />}
                title="Không tìm thấy món ăn phù hợp"
                description="Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc danh mục."
              />
            ) : null}
          </div>
        </section>
      </main>

      <DishFormModal
        key={editingDish?.id ?? (dishModalOpen ? "new-dish" : "closed")}
        open={dishModalOpen}
        editingDish={editingDish}
        categories={categories}
        defaultSku={`MN-00${dishes.length + 1}`}
        onClose={() => setDishModalOpen(false)}
        onSave={handleSaveDish}
      />

      <CategoryFormModal
        key={catModalOpen ? "open-cat" : "closed-cat"}
        open={catModalOpen}
        onClose={() => setCatModalOpen(false)}
        onCreate={handleCreateCategory}
      />

      <ToastBanner message={toast} />
    </>
  );
}
