import type { Metadata } from "next";
import { AdminInventoryView } from "@/features/admin/inventory/admin-inventory-view";

export const metadata: Metadata = {
  title: "Tổng quan kho nguyên liệu",
};

export default function AdminInventoryPage() {
  return <AdminInventoryView />;
}
