const messages: Record<string, string> = {
  AUTH_REQUIRED: "Vui lòng đăng nhập để tiếp tục.",
  AUTH_INVALID_CREDENTIALS: "Email hoặc mật khẩu không đúng.",
  AUTH_ACCOUNT_INACTIVE: "Tài khoản không hoạt động.",
  RATE_LIMITED: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.",
  FORBIDDEN: "Bạn không có quyền thực hiện thao tác này.",
  VERSION_CONFLICT: "Dữ liệu đã thay đổi. Vui lòng tải lại.",
  CLIENT_NETWORK_ERROR: "Không kết nối được hệ thống. Vui lòng kiểm tra mạng.",
  CLIENT_TIMEOUT: "Yêu cầu đã hết thời gian chờ.",
};

export function safeErrorMessage(code: string): string {
  return messages[code] ?? "Không thể thực hiện thao tác. Vui lòng thử lại.";
}
