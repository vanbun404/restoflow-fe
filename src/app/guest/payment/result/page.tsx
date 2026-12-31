import { Suspense } from "react";
import type { Metadata } from "next";
import { GuestPaymentResultView } from "@/features/guest/components/guest-payment-result-view";

export const metadata: Metadata = {
  title: "Kết quả thanh toán — RestoFlow",
};

export default function GuestPaymentResultPage() {
  return (
    <Suspense fallback={null}>
      <GuestPaymentResultView />
    </Suspense>
  );
}
