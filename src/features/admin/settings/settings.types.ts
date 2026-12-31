export type AuditModule =
  | "Thực đơn"
  | "Kho nguyên liệu"
  | "Thanh toán"
  | "Nhân sự";

export type AuditLevel = "info" | "warning" | "danger";

export interface AuditLogItem {
  id: string;
  time: string;
  user: string;
  role: string;
  module: AuditModule;
  detail: string;
  level: AuditLevel;
}

export interface RestaurantSettingsState {
  brandName: string;
  address: string;
  phone: string;
  openHours: string;
  vatRate: string;
  serviceFeeRate: string;
  bankAccount: string;
  autoPrintKitchen: boolean;
  autoDeductInventory: boolean;
}
