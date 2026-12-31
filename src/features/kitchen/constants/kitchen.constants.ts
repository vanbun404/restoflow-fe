import type {
  KitchenCancelRequest,
  KitchenHistoryRecord,
  KitchenStation,
  KitchenStationFilter,
  KitchenTicket,
  ShortageOption,
} from "../types/kitchen.types";

export const KITCHEN_STATION_LABELS: Record<KitchenStation, string> = {
  hot: "Bếp nóng",
  cold: "Bếp lạnh",
  bar: "Quầy bar",
};

export const KITCHEN_STATION_FILTERS: {
  key: KitchenStationFilter;
  label: string;
}[] = [
  { key: "all", label: "Tất cả khu vực" },
  { key: "hot", label: "Bếp nóng" },
  { key: "cold", label: "Bếp lạnh" },
  { key: "bar", label: "Quầy bar" },
];

export const INITIAL_KITCHEN_TICKETS: KitchenTicket[] = [
  // Cột 1: Đơn mới
  {
    id: "T-1045",
    orderCode: "#ĐH-1045",
    tableName: "Bàn 11",
    dishTitle: "1x Lẩu Thái hải sản (Nồi lớn)",
    station: "hot",
    status: "new",
    elapsedSeconds: 3 * 60 + 18,
    note: "Ít cay, không bỏ ngò gai",
    allergy: "Dị ứng đậu phộng",
    allergySeverity: "danger",
    allergyAcknowledged: false,
  },
  {
    id: "T-1046",
    orderCode: "#ĐH-1046",
    tableName: "Bàn 03",
    dishTitle: "1x Gỏi ngó sen tôm thịt",
    station: "cold",
    status: "new",
    elapsedSeconds: 2 * 60 + 5,
    note: "Nước mắm để riêng",
    allergy: null,
  },
  {
    id: "T-1047",
    orderCode: "#ĐH-1047",
    tableName: "VIP 02",
    dishTitle: "4x Trà đào cam sả",
    station: "bar",
    status: "new",
    elapsedSeconds: 1 * 60 + 12,
    note: "2 ly ít đá, 2 ly đá vừa",
    allergy: null,
  },

  // Cột 2: Đang chế biến
  {
    id: "T-1042",
    orderCode: "#ĐH-1042",
    tableName: "Bàn 08",
    dishTitle: "2x Bò bít tết sốt tiêu đen",
    station: "hot",
    status: "cooking",
    elapsedSeconds: 11 * 60 + 40,
    note: "Chín vừa (Medium), sốt để riêng",
    allergy: "Không ăn hành tây",
    allergySeverity: "warning",
    allergyAcknowledged: true,
  },
  {
    id: "T-1043",
    orderCode: "#ĐH-1043",
    tableName: "VIP 01",
    dishTitle: "2x Khoai tây nghiền bơ tỏi",
    station: "hot",
    status: "cooking",
    elapsedSeconds: 7 * 60 + 15,
    note: "Làm nóng giòn mặt",
    allergy: null,
  },

  // Cột 3: Hoàn thành (Chờ phục vụ nhận)
  {
    id: "T-1039",
    orderCode: "#ĐH-1039",
    tableName: "Bàn 05",
    dishTitle: "3x Trà đào cam sả",
    station: "bar",
    status: "done",
    elapsedSeconds: 4 * 60,
    note: "Đá vừa",
    allergy: null,
    completedSummary: "Xong lúc 19:12 (4p)",
  },
  {
    id: "T-1038",
    orderCode: "#ĐH-1038",
    tableName: "Bàn 03",
    dishTitle: "2x Cà phê sữa đá",
    station: "bar",
    status: "done",
    elapsedSeconds: 3 * 60,
    note: "Ít ngọt",
    allergy: null,
    completedSummary: "Xong lúc 19:10 (3p)",
  },
];

export const INITIAL_KITCHEN_HISTORY: KitchenHistoryRecord[] = [
  {
    id: "H-1037",
    orderCode: "#ĐH-1037",
    tableName: "Bàn 08",
    dishTitle: "1x Gỏi ngó sen tôm thịt",
    station: "cold",
    prepMinutes: 6,
    completedAt: "18:56",
    statusLabel: "Đã giao bàn",
  },
  {
    id: "H-1035",
    orderCode: "#ĐH-1035",
    tableName: "VIP 01",
    dishTitle: "3x Bò bít tết sốt tiêu đen",
    station: "hot",
    prepMinutes: 12,
    completedAt: "18:49",
    statusLabel: "Đã giao bàn",
  },
  {
    id: "H-1034",
    orderCode: "#ĐH-1034",
    tableName: "Bàn 12",
    dishTitle: "1x Lẩu Thái hải sản",
    station: "hot",
    prepMinutes: 14,
    completedAt: "18:41",
    statusLabel: "Đã giao bàn",
  },
  {
    id: "H-1031",
    orderCode: "#ĐH-1031",
    tableName: "Bàn 09",
    dishTitle: "2x Trà đào cam sả",
    station: "bar",
    prepMinutes: 3,
    completedAt: "18:34",
    statusLabel: "Đã giao bàn",
  },
];

export const INITIAL_CANCEL_REQUESTS: KitchenCancelRequest[] = [
  {
    id: "C-1044",
    tableName: "Bàn 05",
    orderCode: "#ĐH-1044",
    timeAgo: "1 phút",
    dishTitle: "1x Khoai tây nghiền bơ tỏi",
    reason: "Khách đổi sang món khác",
    resolution: "pending",
  },
  {
    id: "C-1041",
    tableName: "Bàn 09",
    orderCode: "#ĐH-1041",
    timeAgo: "4 phút",
    dishTitle: "1x Trà đào cam sả",
    reason: "Nhập nhầm số lượng",
    resolution: "pending",
  },
];

export const INITIAL_SHORTAGE_OPTIONS: ShortageOption[] = [
  { id: "nl-beef", label: "Thịt bò thăn Úc (Còn 2 phần)" },
  { id: "nl-shrimp", label: "Tôm sú tươi (Sắp hết)" },
  { id: "nl-lotus", label: "Ngó sen tươi" },
  { id: "nl-peach", label: "Đào ngâm (Quầy bar)" },
];
