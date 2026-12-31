export type AdminRoleTag = "Chủ quán" | "Thu ngân" | "Phục vụ" | "Bếp/Pha chế";

export interface AdminStaffMember {
  id: string;
  code: string;
  initials: string;
  avatarTone: "primary" | "info" | "warning" | "secondary" | "muted";
  fullName: string;
  email: string;
  roles: AdminRoleTag[];
  areaShift: string;
  status: "active" | "locked";
  lastLogin: string;
}
