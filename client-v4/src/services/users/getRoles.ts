// src/services/users/getRoles.ts

import * as UserRoleRepository from "@/repositories/userRole.repository";

import { requirePermission } from "@/lib/auth/requirePermission";

import { Permissions } from "@/constants/permissions";

export async function getRoles(
  userCode: string
) {
  await requirePermission(
    Permissions.USERS_VIEW
  );

  const { data, error } =
    await UserRoleRepository.getUserRoles(
      userCode
    );

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
    data,
  };
}
