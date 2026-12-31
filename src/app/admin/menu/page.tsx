import type { Metadata } from "next";
import { AdminMenuView } from "@/features/admin/menu/admin-menu-view";

export const metadata: Metadata = {
  title: "Danh mục & Danh sách món ăn",
};

export default function AdminMenuPage() {
  return <AdminMenuView />;
}
