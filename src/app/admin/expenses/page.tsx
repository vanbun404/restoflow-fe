import type { Metadata } from "next";
import { AdminExpensesView } from "@/features/admin/expenses/admin-expenses-view";

export const metadata: Metadata = {
  title: "Chi phí vận hành",
};

export default function AdminExpensesPage() {
  return <AdminExpensesView />;
}
