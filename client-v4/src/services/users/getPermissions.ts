// src/services/users/getPermissions.ts

import { getUserPermissions } from "@/services/rbac/getUserPermissions";

import { requirePermission } from "@/lib/auth/requirePermission";

import { Permissions } from "@/constants/permissions";

export async function getPermissions(
  userCode: string
) {
  await requirePermission(
    Permissions.USERS_VIEW
  );

  const permissions =
    await getUserPermissions(userCode);

  return {
    success: true,
    data: permissions,
  };
}