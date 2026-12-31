import type {
  AuditLogItem,
  AuditModule,
  RestaurantSettingsState,
} from "./settings.types";

export const ADMIN_SETTINGS_ENDPOINTS = {
  AUDIT_LOGS: "/api/admin/audit-logs",
  SETTINGS: "/api/admin/settings",
  BACKUP: "/api/admin/backup",
} as const;

export const AUDIT_MODULES: AuditModule[] = [
  "Thực đơn",
  "Kho nguyên liệu",
  "Thanh toán",
  "Nhân sự",
];

export const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: "log-1",
    time: "29/12 · 14:22",
    user: "Nguyễn Minh Tuấn",
    role: "Chủ quán",
    module: "Thực đơn",
    detail:
      'Cập nhật giá bán "Bò bít tết sốt tiêu đen" từ 235.000 đ → 245.000 đ',
    level: "warning",
  },
  {
    id: "log-2",
    time: "29/12 · 13:45",
    user: "Lê Hoàng Nam",
    role: "Thu ngân",
    module: "Thanh toán",
    detail: "Xác nhận thanh toán VietQR bàn 08 (#ORD-1042 · 645.000 đ)",
    level: "info",
  },
  {
    id: "log-3",
    time: "29/12 · 11:30",
    user: "Trần Thị Mai",
    role: "Bếp trưởng",
    module: "Kho nguyên liệu",
    detail:
      'Đánh dấu "Gỏi ngó sen tôm thịt" tạm hết khả dụng do hết ngó sen tươi',
    level: "danger",
  },
  {
    id: "log-4",
    time: "29/12 · 09:15",
    user: "Nguyễn Minh Tuấn",
    role: "Chủ quán",
    module: "Kho nguyên liệu",
    detail: "Duyệt phiếu nhập hàng #PN-2026-040 (+8.450.000 đ)",
    level: "info",
  },
  {
    id: "log-5",
    time: "28/12 · 22:10",
    user: "Lê Hoàng Nam",
    role: "Thu ngân",
    module: "Thanh toán",
    detail: "Chốt ca tối 28/12: Doanh thu 44.800.000 đ · Chênh lệch 0 đ",
    level: "info",
  },
  {
    id: "log-6",
    time: "28/12 · 16:05",
    user: "Nguyễn Minh Tuấn",
    role: "Chủ quán",
    module: "Nhân sự",
    detail: "Cấp quyền truy cập POS cho nhân viên phục vụ Phạm Quốc Bảo",
    level: "warning",
  },
];

export const INITIAL_RESTAURANT_SETTINGS: RestaurantSettingsState = {
  brandName: "RestoFlow Bistro — Chi nhánh Q.1",
  address: "128 Lê Lợi, P. Bến Thành, Quận 1, TP. Hồ Chí Minh",
  phone: "028 3822 9988",
  openHours: "07:00 – 22:30 hàng ngày",
  vatRate: "8",
  serviceFeeRate: "0",
  bankAccount: "Techcombank · 1903 8888 9999 · NGUYEN MINH TUAN",
  autoPrintKitchen: true,
  autoDeductInventory: true,
};
