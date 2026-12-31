import type { Metadata } from "next";
import { AdminInventoryOpsView } from "@/features/admin/inventory/admin-inventory-ops-view";

export const metadata: Metadata = {
  title: "Nhập hàng & Kiểm kê kho",
};

export default function AdminInventoryOperationsPage() {
  return <AdminInventoryOpsView />;
}
