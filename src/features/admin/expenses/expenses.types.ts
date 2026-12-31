export type ExpenseCategory =
  | "Mặt bằng"
  | "Nhân sự"
  | "Điện nước & Gas"
  | "Bảo trì & Khác";

export interface ExpenseRecord {
  id: string;
  code: string;
  date: string;
  title: string;
  note: string;
  cat: ExpenseCategory;
  amount: number;
  status: "paid" | "pending";
}
