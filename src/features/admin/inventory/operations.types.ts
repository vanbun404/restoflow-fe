export type ReceiptStatus = "completed" | "pending" | "cancelled";

export interface PurchaseReceipt {
  id: string;
  code: string;
  time: string;
  supplier: string;
  summary: string;
  itemsCount: number;
  total: number;
  status: ReceiptStatus;
}

export interface StocktakeItem {
  sku: string;
  name: string;
  unit: string;
  bookQty: number;
  actualQty: number;
  note: string;
}
