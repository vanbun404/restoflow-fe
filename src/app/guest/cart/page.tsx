import type { Metadata } from "next";
import { GuestCartView } from "@/features/guest/components/guest-cart-view";

export const metadata: Metadata = {
  title: "Giỏ hàng tại bàn — RestoFlow",
};

export default function GuestCartPage() {
  return <GuestCartView />;
}
