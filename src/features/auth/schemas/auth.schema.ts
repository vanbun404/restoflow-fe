import type {
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginPayload,
} from "../types/auth.types";
import { checkPasswordRules } from "../utils/auth.utils";

export function validateLoginForm(payload: LoginPayload): string | null {
  if (!payload.identifier.trim()) {
    return "Vui lòng nhập email hoặc mã nhân viên do Admin cấp.";
  }
  if (!payload.password) {
    return "Vui lòng nhập mật khẩu.";
  }
  return null;
}

export function validateChangePasswordForm(
  payload: ChangePasswordPayload,
): string | null {
  if (!payload.currentPassword) {
    return "Vui lòng nhập mật khẩu tạm thời do Admin cấp.";
  }

  const rules = checkPasswordRules(payload.newPassword);
  if (!rules.minLength) {
    return "Mật khẩu mới phải có tối thiểu 8 ký tự.";
  }
  if (!rules.hasUpperAndNumber) {
    return "Mật khẩu mới phải bao gồm ít nhất 1 chữ hoa và 1 chữ số.";
  }
  if (payload.newPassword === payload.currentPassword) {
    return "Mật khẩu mới không được trùng với mật khẩu tạm thời.";
  }
  if (payload.newPassword !== payload.confirmPassword) {
    return "Xác nhận mật khẩu mới không khớp.";
  }

  return null;
}

export function validateForgotPasswordForm(
  payload: ForgotPasswordPayload,
): string | null {
  if (!payload.identifier.trim()) {
    return "Vui lòng nhập email hoặc mã nhân viên để gửi yêu cầu.";
  }
  return null;
}
