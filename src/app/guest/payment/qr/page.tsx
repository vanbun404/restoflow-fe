import type { Metadata } from "next";
import { GuestPaymentQrView } from "@/features/guest/components/guest-payment-qr-view";

export const metadata: Metadata = {
  title: "Thanh toán VietQR — RestoFlow",
};

export default function GuestPaymentQrPage() {
  return <GuestPaymentQrView />;
}
