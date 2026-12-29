"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  changePasswordApi,
  loginStaffApi,
  logoutStaffApi,
} from "@/features/auth/api/auth.api";
import { AUTH_STORAGE_KEY } from "@/features/auth/constants/auth.constants";
import type {
  ChangePasswordPayload,
  LoginPayload,
  LoginResult,
  StaffUser,
} from "@/features/auth/types/auth.types";

export interface AuthContextValue {
  user: StaffUser | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<LoginResult>;
  changePassword: (payload: ChangePasswordPayload) => Promise<StaffUser>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedUser: StaffUser | null = null;

function notifyAuthStore() {
  listeners.forEach((listener) => listener());
}

function subscribeAuthStore(listener: () => void) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

function getClientSnapshot(): StaffUser | null {
  if (typeof window === "undefined") return null;
  const raw =
    window.localStorage.getItem(AUTH_STORAGE_KEY) ??
    window.sessionStorage.getItem(AUTH_STORAGE_KEY);

  if (raw === cachedRaw) {
    return cachedUser;
  }

  cachedRaw = raw;
  if (!raw) {
    cachedUser = null;
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as { user?: StaffUser };
    cachedUser = parsed.user ?? null;
  } catch {
    cachedUser = null;
  }
  return cachedUser;
}

function getServerSnapshot(): StaffUser | null {
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(
    subscribeAuthStore,
    getClientSnapshot,
    getServerSnapshot,
  );

  const persistSession = useCallback(
    (nextUser: StaffUser, accessToken: string, rememberMe: boolean) => {
      if (typeof window === "undefined") return;
      const serialized = JSON.stringify({ user: nextUser, accessToken });
      if (rememberMe) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, serialized);
        window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(AUTH_STORAGE_KEY, serialized);
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
      notifyAuthStore();
    },
    [],
  );

  const login = useCallback(
    async (payload: LoginPayload): Promise<LoginResult> => {
      const result = await loginStaffApi(payload);
      persistSession(result.user, result.accessToken, payload.rememberMe);
      return result;
    },
    [persistSession],
  );

  const changePassword = useCallback(
    async (payload: ChangePasswordPayload): Promise<StaffUser> => {
      const updatedUser = await changePasswordApi({
        ...payload,
        identifier: payload.identifier ?? user?.employeeCode ?? user?.email,
      });
      persistSession(updatedUser, `mock-jwt-${updatedUser.employeeCode}`, true);
      return updatedUser;
    },
    [persistSession, user],
  );

  const logout = useCallback(async () => {
    await logoutStaffApi();
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    }
    notifyAuthStore();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      changePassword,
      logout,
    }),
    [user, login, changePassword, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
