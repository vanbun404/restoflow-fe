export type MaterialGroup =
  | "Thịt & Hải sản"
  | "Rau củ & Gia vị"
  | "Đồ uống & Pha chế";

export type StockHealth = "ok" | "low" | "out";

export interface InventoryMaterial {
  id: string;
  sku: string;
  name: string;
  location: string;
  group: MaterialGroup;
  stock: number;
  minStock: number;
  unit: string;
  unitPrice: number;
}
