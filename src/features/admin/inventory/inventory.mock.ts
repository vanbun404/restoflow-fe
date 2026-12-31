import type {
  InventoryMaterial,
  MaterialGroup,
  StockHealth,
} from "./inventory.types";

export const ADMIN_INVENTORY_ENDPOINTS = {
  LIST: "/api/admin/inventory/ingredients",
  CREATE: "/api/admin/inventory/ingredients",
  QUICK_RESTOCK: "/api/admin/inventory/receipts",
} as const;

export const MATERIAL_GROUPS: MaterialGroup[] = [
  "Thịt & Hải sản",
  "Rau củ & Gia vị",
  "Đồ uống & Pha chế",
];

export const INITIAL_INVENTORY_MATERIALS: InventoryMaterial[] = [
  {
    id: "1",
    sku: "NL-001",
    name: "Thăn ngoại bò Úc",
    location: "Kho đông · Ngăn B1",
    group: "Thịt & Hải sản",
    stock: 18.5,
    minStock: 6,
    unit: "kg",
    unitPrice: 320000,
  },
  {
    id: "2",
    sku: "NL-012",
    name: "Tôm sú tươi",
    location: "Kho mát · Kệ A2",
    group: "Thịt & Hải sản",
    stock: 2.2,
    minStock: 5,
    unit: "kg",
    unitPrice: 280000,
  },
  {
    id: "3",
    sku: "NL-015",
    name: "Mực ống làm sạch",
    location: "Kho đông · Ngăn B2",
    group: "Thịt & Hải sản",
    stock: 5.8,
    minStock: 4,
    unit: "kg",
    unitPrice: 260000,
  },
  {
    id: "4",
    sku: "NL-025",
    name: "Ngó sen tươi",
    location: "Kho rau · Kệ C1",
    group: "Rau củ & Gia vị",
    stock: 0,
    minStock: 3,
    unit: "kg",
    unitPrice: 45000,
  },
  {
    id: "5",
    sku: "NL-008",
    name: "Bơ lạt Anchor",
    location: "Kho mát · Kệ A1",
    group: "Rau củ & Gia vị",
    stock: 0.8,
    minStock: 2,
    unit: "kg",
    unitPrice: 240000,
  },
  {
    id: "6",
    sku: "NL-032",
    name: "Đào ngâm miếng",
    location: "Kho khô · Kệ D3",
    group: "Đồ uống & Pha chế",
    stock: 8.2,
    minStock: 3,
    unit: "kg",
    unitPrice: 85000,
  },
  {
    id: "7",
    sku: "NL-021",
    name: "Sữa đặc có đường",
    location: "Kho khô · Kệ D1",
    group: "Đồ uống & Pha chế",
    stock: 14.0,
    minStock: 5,
    unit: "lít",
    unitPrice: 55000,
  },
];

export function getStockHealth(item: InventoryMaterial): StockHealth {
  if (item.stock <= 0) return "out";
  if (item.stock < item.minStock) return "low";
  return "ok";
}
