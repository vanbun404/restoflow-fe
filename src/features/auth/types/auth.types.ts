export type StaffRole = "owner" | "waiter" | "kitchen" | "cashier";

export interface StaffUser {
  id: string;
  employeeCode: string;
  email: string;
  displayName: string;
  role: StaffRole;
  active: boolean;
  mustChangePassword: boolean;
}

export interface LoginPayload {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResult {
  user: StaffUser;
  accessToken: string;
  requiresPasswordChange: boolean;
}

export interface ChangePasswordPayload {
  identifier?: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ForgotPasswordPayload {
  identifier: string;
  note?: string;
}

export interface PasswordRuleCheck {
  minLength: boolean;
  hasUpperAndNumber: boolean;
  isValid: boolean;
}
