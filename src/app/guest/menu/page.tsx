import type { Metadata } from "next";
import { GuestMenuView } from "@/features/guest/components/guest-menu-view";

export const metadata: Metadata = {
  title: "Thực đơn tại bàn — RestoFlow",
};

export default function GuestMenuPage() {
  return <GuestMenuView />;
}
