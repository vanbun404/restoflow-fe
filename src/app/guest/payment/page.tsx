import type { Metadata } from "next";
import { GuestPaymentView } from "@/features/guest/components/guest-payment-view";

export const metadata: Metadata = {
  title: "Hóa đơn & Thanh toán — RestoFlow",
};

export default function GuestPaymentPage() {
  return <GuestPaymentView />;
}
