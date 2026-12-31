import type { Metadata } from "next";
import { AdminSettingsView } from "@/features/admin/settings/admin-settings-view";

export const metadata: Metadata = {
  title: "Nhật ký & Cài đặt hệ thống",
};

export default function AdminSettingsPage() {
  return <AdminSettingsView />;
}
