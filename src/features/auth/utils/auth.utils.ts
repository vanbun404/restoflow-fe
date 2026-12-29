import type { PasswordRuleCheck } from "../types/auth.types";

export function checkPasswordRules(password: string): PasswordRuleCheck {
  const minLength = password.length >= 8;
  const hasUpperAndNumber = /[A-Z]/.test(password) && /\d/.test(password);

  return {
    minLength,
    hasUpperAndNumber,
    isValid: minLength && hasUpperAndNumber,
  };
}

export function normalizeIdentifier(value: string): string {
  return value.trim().toLowerCase();
}
