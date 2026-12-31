import type { Metadata } from "next";
import { AdminFinanceView } from "@/features/admin/finance/admin-finance-view";

export const metadata: Metadata = {
  title: "Doanh thu & Lợi nhuận",
};

export default function AdminFinancePage() {
  return <AdminFinanceView />;
}
