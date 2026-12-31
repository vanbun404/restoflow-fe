import type { Metadata } from "next";
import { StaffTablesView } from "@/features/staff/components/staff-tables-view";

export const metadata: Metadata = {
  title: "Phục vụ — Sơ đồ bàn",
};

export default function StaffTablesPage() {
  return <StaffTablesView />;
}
