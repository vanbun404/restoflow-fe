/**
 * Bộ hàm định dạng tiền tệ, số lượng, phần trăm và ngày giờ chuẩn tiếng Việt (vi-VN)
 * dùng thống nhất trên toàn bộ phân hệ RestoFlow.
 */

/** Định dạng tiền VNĐ: 125000 -> "125.000 đ" */
export function formatVnd(amount: number): string {
  return `${Math.round(amount).toLocaleString("vi-VN")} đ`;
}

/** Định dạng đơn vị triệu đồng cho biểu đồ: 18.4 -> "18,4 triệu đ" */
export function formatMillionVnd(million: number): string {
  return `${Number(million).toLocaleString("vi-VN", {
    maximumFractionDigits: 2,
  })} triệu đ`;
}

/** Định dạng số lượng kèm đơn vị tính: (14.5, "kg") -> "14,5 kg" */
export function formatQty(
  value: number,
  unit?: string,
  maxDecimals = 1,
): string {
  const formatted = Number(value).toLocaleString("vi-VN", {
    maximumFractionDigits: maxDecimals,
  });
  return unit ? `${formatted} ${unit}` : formatted;
}

/** Định dạng chênh lệch số lượng có dấu +/-: (2.5, "kg") -> "+2,5 kg", (0, "kg") -> "0 kg" */
export function formatSignedQty(
  diff: number,
  unit?: string,
  maxDecimals = 2,
): string {
  const normalized = Number(diff.toFixed(maxDecimals));
  if (normalized === 0) {
    return unit ? `0 ${unit}` : "0";
  }
  const sign = normalized > 0 ? "+" : "";
  const formatted = normalized.toLocaleString("vi-VN", {
    maximumFractionDigits: maxDecimals,
  });
  return unit ? `${sign}${formatted} ${unit}` : `${sign}${formatted}`;
}

/** Định dạng phần trăm chuẩn vi-VN: 68.45 -> "68,5%" */
export function formatPercentVi(value: number, decimals = 1): string {
  return `${Number(value).toFixed(decimals).replace(".", ",")}%`;
}

/** Định dạng ngày dd/MM/yyyy từ chuỗi ISO hoặc đối tượng Date */
export function formatDateVi(input: string | Date): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input);
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/** Định dạng ngày giờ dd/MM/yyyy · HH:mm từ chuỗi ISO hoặc đối tượng Date */
export function formatDateTimeVi(input: string | Date): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input);
  const day = formatDateVi(date);
  const time = date.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${day} · ${time}`;
}
