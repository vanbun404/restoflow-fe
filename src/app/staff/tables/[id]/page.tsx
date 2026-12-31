import type { Metadata } from "next";
import { StaffTableDetailView } from "@/features/staff/components/staff-table-detail-view";

export const metadata: Metadata = {
  title: "Phục vụ — Chi tiết bàn",
};

export default async function StaffTableDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <StaffTableDetailView tableId={id} />;
}
