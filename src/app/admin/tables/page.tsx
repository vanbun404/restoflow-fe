import type { Metadata } from "next";
import { AdminTablesView } from "@/features/admin/tables/admin-tables-view";

export const metadata: Metadata = {
  title: "Quản lý bàn & mã QR",
};

export default function AdminTablesPage() {
  return <AdminTablesView />;
}
