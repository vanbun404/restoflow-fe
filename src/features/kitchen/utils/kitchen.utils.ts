import type { KitchenTicketStatus } from "../types/kitchen.types";

/** Chuyển số giây sang dạng MM:SS (VD: 198 -> "03:18") */
export function formatElapsedTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Xác định màu cảnh báo thời gian chờ trên phiếu món:
 * - Đơn mới: >= 5 phút đỏ, >= 3 phút vàng, dưới 3 phút trung tính
 * - Đang chế biến: >= 10 phút đỏ, >= 8 phút vàng, dưới 8 phút xanh info
 */
export function getTimerBadgeClass(
  totalSeconds: number,
  status: KitchenTicketStatus,
): string {
  if (status === "new") {
    if (totalSeconds >= 5 * 60) {
      return "bg-danger-container text-on-danger-container";
    }
    if (totalSeconds >= 3 * 60) {
      return "bg-warning-container text-on-warning-container";
    }
    return "bg-light-surface-container text-light-on-surface";
  }

  if (status === "cooking") {
    if (totalSeconds >= 10 * 60) {
      return "bg-danger-container text-on-danger-container";
    }
    if (totalSeconds >= 8 * 60) {
      return "bg-warning-container text-on-warning-container";
    }
    return "bg-info-container text-on-info-container";
  }

  return "bg-success-container text-on-success-container";
}

/** Trả về giờ hiện tại dạng HH:mm để ghi nhận thời điểm hoàn thành món */
export function formatNowHHMM(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}
