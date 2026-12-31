export type ApiSuccess<T> = {
  success: true;
  data: T;
  message: string;
  requestId: string;
};

export type ApiErrorBody = {
  success: false;
  statusCode: number;
  code: string;
  message: string;
  details: Record<string, unknown> | null;
  requestId: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorBody;
