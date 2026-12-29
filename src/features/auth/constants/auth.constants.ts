import { ROUTES } from "@/constants/routes";
import type { StaffRole, StaffUser } from "../types/auth.types";

export const AUTH_STORAGE_KEY = "restoflow_mock_auth_session";

export const ROLE_LABELS: Record<StaffRole, string> = {
  owner: "Chủ quán / Admin",
  waiter: "Phục vụ",
  kitchen: "Bếp / Pha chế",
  cashier: "Thu ngân",
};

export const ROLE_DEFAULT_ROUTES: Record<StaffRole, string> = {
  owner: ROUTES.ADMIN.DASHBOARD,
  waiter: ROUTES.STAFF.DASHBOARD,
  kitchen: ROUTES.KITCHEN.QUEUE,
  cashier: ROUTES.CASHIER.STATION,
};

export interface MockStaffAccount extends StaffUser {
  password: string;
}

/**
 * Tài khoản mẫu do Admin cấp sẵn để chạy và kiểm thử giao diện trước khi nối NestJS API.
 */
export const MOCK_STAFF_ACCOUNTS: MockStaffAccount[] = [
  {
    id: "usr-owner-001",
    employeeCode: "NV-001",
    email: "admin@restoflow.vn",
    displayName: "Nguyễn Quốc Bảo",
    role: "owner",
    active: true,
    mustChangePassword: false,
    password: "RestoFlow@2026",
  },
  {
    id: "usr-waiter-012",
    employeeCode: "NV-012",
    email: "minhanh@restoflow.vn",
    displayName: "Trần Minh Anh",
    role: "waiter",
    active: true,
    mustChangePassword: false,
    password: "RestoFlow@2026",
  },
  {
    id: "usr-kitchen-015",
    employeeCode: "NV-015",
    email: "bep@restoflow.vn",
    displayName: "Lê Văn Hùng",
    role: "kitchen",
    active: true,
    mustChangePassword: false,
    password: "RestoFlow@2026",
  },
  {
    id: "usr-cashier-018",
    employeeCode: "NV-018",
    email: "thungan@restoflow.vn",
    displayName: "Phạm Thu Hà",
    role: "cashier",
    active: true,
    mustChangePassword: false,
    password: "RestoFlow@2026",
  },
  {
    id: "usr-first-025",
    employeeCode: "NV-025",
    email: "nhanvienmoi@restoflow.vn",
    displayName: "Đỗ Gia Huy",
    role: "waiter",
    active: true,
    mustChangePassword: true,
    password: "Temp@1234",
  },
  {
    id: "usr-locked-099",
    employeeCode: "NV-099",
    email: "khoa@restoflow.vn",
    displayName: "Tài khoản đã khóa",
    role: "waiter",
    active: false,
    mustChangePassword: false,
    password: "RestoFlow@2026",
  },
];
