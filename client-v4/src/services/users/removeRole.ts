// src/services/users/removeRole.ts

import * as UserRoleRepository from "@/repositories/userRole.repository";

import { requirePermission } from "@/lib/auth/requirePermission";

import { Permissions } from "@/constants/permissions";

export async function removeRole(
  userCode: string,
  roleCode: string
) {
  await requirePermission(
    Permissions.USERS_REMOVE_ROLES
  );

  await UserRoleRepository.removeRole(
    userCode,
    roleCode
  );

  return {
    success: true,
    message: "Role removed successfully.",
  };
}