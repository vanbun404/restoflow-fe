import type { Metadata } from "next";
import { GuestDishDetailView } from "@/features/guest/components/guest-dish-detail-view";

export const metadata: Metadata = {
  title: "Chi tiết món ăn — RestoFlow",
};

export default async function GuestDishDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GuestDishDetailView dishId={id} />;
}
