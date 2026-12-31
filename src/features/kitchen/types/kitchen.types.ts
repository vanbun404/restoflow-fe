export type KitchenStation = "hot" | "cold" | "bar";

export type KitchenStationFilter = "all" | KitchenStation;

export type KitchenTicketStatus = "new" | "cooking" | "done";

export type KitchenMainTab = "queue" | "history";

export interface KitchenTicket {
  id: string;
  orderCode: string;
  tableName: string;
  dishTitle: string;
  station: KitchenStation;
  status: KitchenTicketStatus;
  /** Số giây đã trôi qua kể từ khi vào hàng đợi (dùng để đếm tăng mỗi giây) */
  elapsedSeconds: number;
  note: string;
  /** null nếu khách không có ghi chú dị ứng / kiêng */
  allergy: string | null;
  /** Mức độ cảnh báo dị ứng: danger = dị ứng nặng (đỏ), warning = kiêng ăn (vàng) */
  allergySeverity?: "danger" | "warning";
  /** Đã xác nhận đọc lưu ý dị ứng trước khi bắt đầu làm */
  allergyAcknowledged?: boolean;
  /** Thông tin hoàn thành cho cột "Hoàn thành" (VD: "Xong lúc 19:12 (4p)") */
  completedSummary?: string;
}

export interface KitchenHistoryRecord {
  id: string;
  orderCode: string;
  tableName: string;
  dishTitle: string;
  station: KitchenStation;
  prepMinutes: number;
  completedAt: string;
  statusLabel: string;
}

export interface KitchenCancelRequest {
  id: string;
  tableName: string;
  orderCode: string;
  timeAgo: string;
  dishTitle: string;
  reason: string;
  resolution: "pending" | "approved" | "rejected";
}

export interface ShortageOption {
  id: string;
  label: string;
}
