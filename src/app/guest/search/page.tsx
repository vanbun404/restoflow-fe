import type { Metadata } from "next";
import { GuestSearchView } from "@/features/guest/components/guest-search-view";

export const metadata: Metadata = {
  title: "Tìm kiếm & Lọc món — RestoFlow",
};

export default function GuestSearchPage() {
  return <GuestSearchView />;
}
