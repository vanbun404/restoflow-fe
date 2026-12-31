import type { ApiErrorBody } from "./api.types";

export class ApiClientError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status?: number,
    public readonly details?: Record<string, unknown> | null,
    public readonly requestId?: string,
    public readonly retryAfter?: string | null,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

export async function api<T>(
  path: string,
  init: RequestInit = {},
  accessToken?: string,
): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) throw new ApiClientError("CLIENT_UNKNOWN_ERROR", "Thiếu API base URL");
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (typeof init.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  let response: Response;
  try {
    response = await fetch(`${base.replace(/\/$/, "")}${path}`, {
      ...init,
      headers,
      credentials: "include",
      cache: "no-store",
    });
  } catch {
    throw new ApiClientError(
      init.signal?.aborted ? "CLIENT_TIMEOUT" : "CLIENT_NETWORK_ERROR",
      "Không kết nối được hệ thống",
    );
  }

  const requestId = response.headers.get("X-Request-Id") ?? undefined;
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new ApiClientError("CLIENT_INVALID_RESPONSE", "Phản hồi không hợp lệ", response.status, null, requestId);
  }
  if (typeof body === "object" && body !== null && "success" in body) {
    if (response.ok && body.success === true && "data" in body) return body.data as T;
    if (!response.ok && body.success === false && "code" in body && "message" in body &&
        typeof body.code === "string" && typeof body.message === "string") {
      const error = body as ApiErrorBody;
      throw new ApiClientError(error.code, error.message, response.status, error.details, error.requestId ?? requestId, response.headers.get("Retry-After"));
    }
  }
  throw new ApiClientError("CLIENT_INVALID_RESPONSE", "Phản hồi không hợp lệ", response.status, null, requestId);
}
