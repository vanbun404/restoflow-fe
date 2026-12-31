import type { Metadata } from "next";
import { GuestOrdersView } from "@/features/guest/components/guest-orders-view";

export const metadata: Metadata = {
  title: "Theo dõi đơn hàng — RestoFlow",
};

export default function GuestOrdersPage() {
  return <GuestOrdersView />;
}
