"use client";

import { useState } from "react";
import {
  ChefHat,
  Download,
  Headphones,
  IdCard,
  Lock,
  LockOpen,
  Pencil,
  Search,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { AdminPageHeader } from "@/components/layouts/admin-layout-shell";
import {
  EmptyState,
  KpiCard,
  StatusBadge,
  ToastBanner,
  type UiTone,
} from "@/components/ui";
import { useToast } from "@/hooks/use-toast";
import { StaffFormModal } from "./staff-form-modal";
import { ALL_ROLE_TAGS, INITIAL_ADMIN_STAFF } from "./staff.mock";
import type { AdminRoleTag, AdminStaffMember } from "./staff.types";

const AVATAR_STYLES: Record<AdminStaffMember["avatarTone"], string> = {
  primary: "bg-light-primary-container text-light-on-primary-container",
  info: "bg-info-container text-on-info-container",
  warning: "bg-warning-container text-on-warning-container",
  secondary: "bg-light-secondary-container text-light-on-secondary-container",
  muted: "bg-light-surface-container text-light-on-surface-variant",
};

const ROLE_TONES: Record<AdminRoleTag, UiTone> = {
  "Chủ quán": "primary",
  "Thu ngân": "info",
  "Phục vụ": "secondary",
  "Bếp/Pha chế": "warning",
};

function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[parts.length - 2]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}

export function AdminStaffView() {
  const [staffList, setStaffList] =
    useState<AdminStaffMember[]>(INITIAL_ADMIN_STAFF);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "locked">(
    "all",
  );
  const [roleFilter, setRoleFilter] = useState<"all" | AdminRoleTag>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<AdminStaffMember | null>(
    null,
  );
  const { toast, showToast } = useToast();

  const filteredStaff = staffList.filter((member) => {
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      member.fullName.toLowerCase().includes(q) ||
      member.email.toLowerCase().includes(q) ||
      member.code.toLowerCase().includes(q);
    const matchStatus =
      statusFilter === "all" || member.status === statusFilter;
    const matchRole =
      roleFilter === "all" || member.roles.includes(roleFilter);
    return matchQuery && matchStatus && matchRole;
  });

  const activeCount = staffList.filter((m) => m.status === "active").length;
  const lockedCount = staffList.length - activeCount;

  function toggleLock(memberId: string) {
    setStaffList((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        const nextStatus = m.status === "active" ? "locked" : "active";
        showToast(
          nextStatus === "locked"
            ? `Đã tạm khóa tài khoản ${m.fullName}`
            : `Đã mở khóa tài khoản ${m.fullName}`,
        );
        return { ...m, status: nextStatus };
      }),
    );
  }

  function handleSaveMember(payload: {
    fullName: string;
    email: string;
    areaShift: string;
    roles: AdminRoleTag[];
  }) {
    if (editingMember) {
      setStaffList((prev) =>
        prev.map((m) =>
          m.id === editingMember.id
            ? {
                ...m,
                ...payload,
                initials: makeInitials(payload.fullName),
              }
            : m,
        ),
      );
      showToast(`Đã cập nhật tài khoản ${payload.fullName}`);
    } else {
      const nextNum = String(staffList.length + 1).padStart(3, "0");
      const created: AdminStaffMember = {
        id: `st-${Date.now()}`,
        code: `NV-${nextNum}`,
        initials: makeInitials(payload.fullName),
        avatarTone: "primary",
        ...payload,
        status: "active",
        lastLogin: "Chưa đăng nhập (MK tạm: Temp@1234)",
      };
      setStaffList((prev) => [created, ...prev]);
      showToast(`Đã cấp tài khoản ${created.code} (MK tạm: Temp@1234)`);
    }
    setModalOpen(false);
  }

  return (
    <>
      <AdminPageHeader
        title="Quản lý người dùng"
        subtitle={`Thứ Ba, 29/12/2026 · ${staffList.length} tài khoản nhân sự`}
        actions={
          <>
            <button
              type="button"
              onClick={() =>
                showToast("Đang chuẩn bị tệp xuất danh sách nhân sự (mock).")
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors font-body text-label-lg cursor-pointer"
            >
              <Download className="w-[18px] h-[18px]" />
              <span>Xuất danh sách</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingMember(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity font-body text-label-lg cursor-pointer"
            >
              <UserPlus className="w-[18px] h-[18px]" />
              <span>Thêm người dùng</span>
            </button>
          </>
        }
      />

      <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto flex flex-col gap-6">
        <section
          aria-label="Thống kê tài khoản theo vai trò"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
        >
          <KpiCard
            label="Tổng tài khoản"
            value={`${staffList.length} người`}
            subtext={`${activeCount} hoạt động · ${lockedCount} khóa`}
            icon={<IdCard className="w-5 h-5" />}
            iconTone="primary"
          />
          <KpiCard
            label="Phục vụ & Thu ngân"
            value="12 nhân sự"
            subtext="8 phục vụ · 4 thu ngân"
            icon={<Headphones className="w-5 h-5" />}
            iconTone="info"
          />
          <KpiCard
            label="Bếp & Pha chế"
            value="4 nhân sự"
            subtext="3 bếp chính · 1 pha chế"
            icon={<ChefHat className="w-5 h-5" />}
            iconTone="warning"
          />
          <KpiCard
            label="Tài khoản đa vai trò"
            value={`${staffList.filter((m) => m.roles.length > 1).length} tài khoản`}
            subtext="Chọn vai trò khi đăng nhập"
            icon={<ShieldCheck className="w-5 h-5" />}
            iconTone="secondary"
          />
        </section>

        <section
          aria-label="Danh sách tài khoản nhân sự"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-sm flex flex-col overflow-hidden"
        >
          <div className="p-6 border-b border-light-outline-variant flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 min-w-[260px] max-w-md">
                <Search className="w-[18px] h-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm theo tên, email hoặc mã NV..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="status-filter"
                  className="font-body text-label-md text-light-on-surface-variant"
                >
                  Trạng thái:
                </label>
                <select
                  id="status-filter"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(
                      e.target.value as "all" | "active" | "locked",
                    )
                  }
                  className="px-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="active">Đang hoạt động</option>
                  <option value="locked">Tạm khóa</option>
                </select>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Lọc theo vai trò"
            >
              {(["all", ...ALL_ROLE_TAGS] as const).map((role) => {
                const active = roleFilter === role;
                return (
                  <button
                    key={role}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRoleFilter(role)}
                    className={`px-3.5 py-1.5 rounded-full font-body text-label-md transition-colors cursor-pointer ${
                      active
                        ? "bg-light-primary text-light-on-primary"
                        : "bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface"
                    }`}
                  >
                    {role === "all" ? `Tất cả (${staffList.length})` : role}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th className="px-5 py-3 font-body text-label-md text-light-on-surface-variant">
                    Nhân viên
                  </th>
                  <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                    Mã NV
                  </th>
                  <th className="px-4 py-3 min-w-[132px] font-body text-label-md text-light-on-surface-variant">
                    Vai trò
                  </th>
                  <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                    Khu vực / Ca
                  </th>
                  <th className="px-4 py-3 min-w-[144px] font-body text-label-md text-light-on-surface-variant">
                    Trạng thái
                  </th>
                  <th className="px-4 py-3 font-body text-label-md text-light-on-surface-variant">
                    Đăng nhập gần nhất
                  </th>
                  <th className="px-5 py-3 font-body text-label-md text-light-on-surface-variant text-right">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filteredStaff.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-light-surface-container-low transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-headline text-label-lg shrink-0 ${AVATAR_STYLES[member.avatarTone]}`}
                        >
                          {member.initials}
                        </div>
                        <div>
                          <p className="font-body text-title-md text-light-on-surface">
                            {member.fullName}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-mono-md text-light-on-surface-variant">
                      {member.code}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {member.roles.map((r) => (
                          <StatusBadge key={r} tone={ROLE_TONES[r]}>
                            {r}
                          </StatusBadge>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      {member.areaShift}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge
                        tone={member.status === "active" ? "success" : "danger"}
                        dot
                      >
                        {member.status === "active" ? "Hoạt động" : "Tạm khóa"}
                      </StatusBadge>
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {member.lastLogin}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMember(member);
                            setModalOpen(true);
                          }}
                          aria-label={`Chỉnh sửa ${member.fullName}`}
                          className="p-2 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface cursor-pointer"
                        >
                          <Pencil className="w-[17px] h-[17px]" />
                        </button>
                        {!member.roles.includes("Chủ quán") ? (
                          <button
                            type="button"
                            onClick={() => toggleLock(member.id)}
                            aria-label={
                              member.status === "active"
                                ? `Khóa tài khoản ${member.fullName}`
                                : `Mở khóa tài khoản ${member.fullName}`
                            }
                            className={`p-2 rounded-lg cursor-pointer ${
                              member.status === "active"
                                ? "text-light-on-surface-variant hover:bg-danger-container hover:text-on-danger-container"
                                : "text-light-primary hover:bg-light-primary-container"
                            }`}
                          >
                            {member.status === "active" ? (
                              <Lock className="w-[17px] h-[17px]" />
                            ) : (
                              <LockOpen className="w-[17px] h-[17px]" />
                            )}
                          </button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredStaff.length === 0 ? (
              <EmptyState
                icon={<Users className="w-9 h-9" />}
                title="Không tìm thấy tài khoản phù hợp"
                description="Thử thay đổi bộ lọc vai trò, trạng thái hoặc từ khóa tìm kiếm."
              />
            ) : null}
          </div>

          <footer className="px-5 py-3.5 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3 bg-light-surface-container-lowest">
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Hiển thị {filteredStaff.length} / {staffList.length} tài khoản
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled
                className="px-3 py-1.5 rounded-lg border border-light-outline-variant text-light-outline opacity-50 cursor-not-allowed font-body text-label-md"
              >
                Trước
              </button>
              <button
                type="button"
                className="px-3 py-1.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md tabular-nums"
              >
                1
              </button>
              <button
                type="button"
                disabled
                className="px-3 py-1.5 rounded-lg border border-light-outline-variant text-light-outline opacity-50 cursor-not-allowed font-body text-label-md"
              >
                Sau
              </button>
            </div>
          </footer>
        </section>
      </main>

      <StaffFormModal
        key={editingMember?.id ?? (modalOpen ? "new-staff" : "closed")}
        open={modalOpen}
        editingMember={editingMember}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveMember}
      />

      <ToastBanner message={toast} />
    </>
  );
}
