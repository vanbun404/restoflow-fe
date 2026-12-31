import type { PurchaseReceipt, StocktakeItem } from "./operations.types";

export const ADMIN_INVENTORY_OPS_ENDPOINTS = {
  RECEIPTS: "/api/admin/inventory/receipts",
  APPROVE_RECEIPT: "/api/admin/inventory/receipts/:id/approve",
  STOCKTAKE: "/api/admin/inventory/adjustments",
} as const;

export const SUPPLIER_OPTIONS = [
  "Hải sản Tươi Sống Minh Phú",
  "Thịt Bò Nhập Khẩu Úc Việt",
  "Nông Sản Sạch Đà Lạt",
  "Kho Đồ Uống & Pha Chế SG",
] as const;

export const QUICK_IMPORT_MATERIALS = [
  "Tôm sú tươi (10 kg)",
  "Ngó sen tươi (8 kg)",
  "Bơ lạt Anchor (5 kg)",
  "Thăn ngoại bò Úc (15 kg)",
] as const;

export const INITIAL_PURCHASE_RECEIPTS: PurchaseReceipt[] = [
  {
    id: "1",
    code: "#PN-2026-042",
    time: "29/12/2026 · 08:30",
    supplier: "Hải sản Tươi Sống Minh Phú",
    summary: "Tôm sú, mực ống, nghêu",
    itemsCount: 3,
    total: 4850000,
    status: "pending",
  },
  {
    id: "2",
    code: "#PN-2026-041",
    time: "29/12/2026 · 07:45",
    supplier: "Nông Sản Sạch Đà Lạt",
    summary: "Ngó sen, nấm kim châm, rau lẩu",
    itemsCount: 5,
    total: 1620000,
    status: "pending",
  },
  {
    id: "3",
    code: "#PN-2026-040",
    time: "28/12/2026 · 15:10",
    supplier: "Thịt Bò Nhập Khẩu Úc Việt",
    summary: "Thăn ngoại bò Úc, bơ lạt Anchor",
    itemsCount: 4,
    total: 8450000,
    status: "completed",
  },
  {
    id: "4",
    code: "#PN-2026-039",
    time: "27/12/2026 · 10:20",
    supplier: "Kho Đồ Uống & Pha Chế SG",
    summary: "Đào ngâm, sữa đặc, cà phê",
    itemsCount: 6,
    total: 3280000,
    status: "completed",
  },
  {
    id: "5",
    code: "#PN-2026-038",
    time: "26/12/2026 · 09:00",
    supplier: "Gia Vị & Thực Phẩm Á Âu",
    summary: "Sốt tiêu đen, dầu oliu",
    itemsCount: 2,
    total: 1150000,
    status: "cancelled",
  },
];

export const INITIAL_STOCKTAKE_ITEMS: StocktakeItem[] = [
  {
    sku: "NL-001",
    name: "Thăn ngoại bò Úc",
    unit: "kg",
    bookQty: 18.5,
    actualQty: 18.2,
    note: "Hao hụt lọc gân mỡ",
  },
  {
    sku: "NL-012",
    name: "Tôm sú tươi",
    unit: "kg",
    bookQty: 2.2,
    actualQty: 2.2,
    note: "Khớp sổ sách",
  },
  {
    sku: "NL-015",
    name: "Mực ống làm sạch",
    unit: "kg",
    bookQty: 5.8,
    actualQty: 5.5,
    note: "Hao hụt rã đông",
  },
  {
    sku: "NL-032",
    name: "Đào ngâm miếng",
    unit: "kg",
    bookQty: 8.2,
    actualQty: 8.2,
    note: "Khớp sổ sách",
  },
];
