"use client";

import { useState, type FormEvent } from "react";
import { ModalDialog } from "@/components/ui";
import { ALL_ROLE_TAGS } from "./staff.mock";
import type { AdminRoleTag, AdminStaffMember } from "./staff.types";

interface StaffFormModalProps {
  open: boolean;
  editingMember: AdminStaffMember | null;
  onClose: () => void;
  onSave: (payload: {
    fullName: string;
    email: string;
    areaShift: string;
    roles: AdminRoleTag[];
  }) => void;
}

export function StaffFormModal({
  open,
  editingMember,
  onClose,
  onSave,
}: StaffFormModalProps) {
  const [fullName, setFullName] = useState(editingMember?.fullName ?? "");
  const [email, setEmail] = useState(editingMember?.email ?? "");
  const [areaShift, setAreaShift] = useState(
    editingMember?.areaShift ?? "Khu vực A · Ca tối",
  );
  const [selectedRoles, setSelectedRoles] = useState<AdminRoleTag[]>(
    editingMember ? [...editingMember.roles] : ["Phục vụ"],
  );

  function toggleRole(role: AdminRoleTag) {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || selectedRoles.length === 0) return;
    onSave({
      fullName: fullName.trim(),
      email: email.trim(),
      areaShift: areaShift.trim() || "Toàn quán",
      roles: selectedRoles,
    });
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={
        editingMember ? "Chỉnh sửa tài khoản" : "Cấp tài khoản nhân sự mới"
      }
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="input-fullname"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Họ và tên
          </label>
          <input
            id="input-fullname"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="VD: Nguyễn Văn An"
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div>
          <label
            htmlFor="input-email"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Email đăng nhập
          </label>
          <input
            id="input-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="an.nguyen@restoflow.vn"
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div>
          <label
            htmlFor="input-area"
            className="block font-body text-label-md text-light-on-surface mb-1"
          >
            Khu vực / Ca làm việc
          </label>
          <input
            id="input-area"
            type="text"
            value={areaShift}
            onChange={(e) => setAreaShift(e.target.value)}
            placeholder="VD: Khu vực A · Ca tối"
            className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div>
          <span className="block font-body text-label-md text-light-on-surface mb-2">
            Phân quyền vai trò (có thể chọn nhiều)
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            {ALL_ROLE_TAGS.map((role) => (
              <label
                key={role}
                className="flex items-center gap-2 p-2.5 rounded-lg border border-light-outline-variant hover:bg-light-surface-container-low cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={selectedRoles.includes(role)}
                  onChange={() => toggleRole(role)}
                  className="w-4 h-4 rounded accent-light-primary"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  {role}
                </span>
              </label>
            ))}
          </div>
        </div>

        {!editingMember ? (
          <p className="font-body text-body-sm text-light-on-surface-variant bg-light-surface-container-low rounded-lg p-3">
            Hệ thống sẽ cấp mật khẩu tạm thời{" "}
            <span className="font-mono text-light-on-surface">Temp@1234</span>{" "}
            và yêu cầu nhân viên đổi mật khẩu ở lần đăng nhập đầu tiên.
          </p>
        ) : null}

        <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:opacity-90 cursor-pointer"
          >
            Lưu tài khoản
          </button>
        </footer>
      </form>
    </ModalDialog>
  );
}
