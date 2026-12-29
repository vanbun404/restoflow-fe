export const ROUTES = {
  HOME: "/",
  AUTH: {
    LOGIN: "/login",
    CHANGE_PASSWORD: "/change-password",
    FORGOT_PASSWORD: "/forgot-password",
  },
  ADMIN: {
    DASHBOARD: "/admin",
    OPERATIONS: "/admin/operations",
    STAFF: "/admin/staff",
    TABLES: "/admin/tables",
    MENU: "/admin/menu",
    RECIPES: "/admin/recipes",
    INVENTORY: "/admin/inventory",
    INVENTORY_OPERATIONS: "/admin/inventory/operations",
    FINANCE: "/admin/finance",
    EXPENSES: "/admin/expenses",
    SETTINGS: "/admin/settings",
  },
  STAFF: {
    DASHBOARD: "/staff",
  },
  KITCHEN: {
    QUEUE: "/kitchen",
  },
  CASHIER: {
    STATION: "/cashier",
  },
  GUEST: {
    QR_ENTRY: "/guest",
  },
} as const;
