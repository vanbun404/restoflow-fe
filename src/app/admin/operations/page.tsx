import type { Metadata } from "next";
import { AdminOperationsView } from "@/features/admin/operations/admin-operations-view";

export const metadata: Metadata = {
  title: "Giám sát vận hành",
};

export default function AdminOperationsPage() {
  return <AdminOperationsView />;
}
