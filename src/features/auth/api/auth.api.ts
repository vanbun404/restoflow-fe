import {
  MOCK_STAFF_ACCOUNTS,
  type MockStaffAccount,
} from "../constants/auth.constants";
import type {
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginPayload,
  LoginResult,
  StaffUser,
} from "../types/auth.types";
import { normalizeIdentifier } from "../utils/auth.utils";

// Lưu trạng thái mật khẩu tạm trong bộ nhớ trình duyệt khi demo đổi mật khẩu
const runtimeAccounts: MockStaffAccount[] = MOCK_STAFF_ACCOUNTS.map((acc) => ({
  ...acc,
}));

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function toStaffUser(account: MockStaffAccount): StaffUser {
  const { password: _password, ...user } = account;
  void _password;
  return user;
}

function findAccount(identifier: string): MockStaffAccount | undefined {
  const normalized = normalizeIdentifier(identifier);
  return runtimeAccounts.find(
    (acc) =>
      acc.email.toLowerCase() === normalized ||
      acc.employeeCode.toLowerCase() === normalized,
  );
}

export const AUTH_API_ENDPOINTS = {
  LOGIN: "/api/auth/login",
  CHANGE_PASSWORD: "/api/auth/password/change",
  RESET_PASSWORD: "/api/auth/password/reset",
  LOGOUT: "/api/auth/logout",
} as const;

/**
 * TODO: Thay bằng POST /api/auth/login khi hoàn thiện backend.
 */
export async function loginStaffApi(
  payload: LoginPayload,
): Promise<LoginResult> {
  await delay(350);

  const account = findAccount(payload.identifier);

  if (!account || account.password !== payload.password) {
    throw new Error("Email/mã nhân viên hoặc mật khẩu không chính xác.");
  }

  if (!account.active) {
    throw new Error(
      "Tài khoản của bạn hiện đang bị khóa. Vui lòng liên hệ Admin hệ thống.",
    );
  }

  return {
    user: toStaffUser(account),
    accessToken: `mock-jwt-${account.employeeCode}-${Date.now()}`,
    requiresPasswordChange: account.mustChangePassword,
  };
}

/**
 * TODO: Thay bằng POST /api/auth/password/change khi hoàn thiện backend.
 */
export async function changePasswordApi(
  payload: ChangePasswordPayload,
): Promise<StaffUser> {
  await delay(350);

  const target = payload.identifier
    ? findAccount(payload.identifier)
    : runtimeAccounts.find((acc) => acc.mustChangePassword) ??
    runtimeAccounts[1];

  if (!target) {
    throw new Error("Không tìm thấy tài khoản nhân viên tương ứng.");
  }

  if (target.password !== payload.currentPassword) {
    throw new Error("Mật khẩu tạm thời do Admin cấp không chính xác.");
  }

  target.password = payload.newPassword;
  target.mustChangePassword = false;

  return toStaffUser(target);
}

/**
 * TODO: Thay bằng POST /api/auth/password/reset khi hoàn thiện backend.
 * Theo API-02: Luôn trả về kết quả chung, không để lộ email/mã NV có tồn tại hay không.
 */
export async function requestPasswordResetApi(
  payload: ForgotPasswordPayload,
): Promise<{ message: string }> {
  await delay(350);
  void payload;

  return {
    message:
      "Hệ thống đã gửi thông báo tới Quản trị viên (Admin) và email nội bộ của bạn.",
  };
}

/**
 * TODO: Thay bằng POST /api/auth/logout khi hoàn thiện backend.
 */
export async function logoutStaffApi(): Promise<void> {
  await delay(150);
}
