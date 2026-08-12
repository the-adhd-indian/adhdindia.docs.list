// src/services/auth/me.ts

import { requireUser } from "@/lib/auth/requireUser";

import { getUserRoles } from "@/services/rbac/getUserRoles";
import { getUserPermissions } from "@/services/rbac/getUserPermissions";

export async function me() {
  const user = await requireUser();

  const roles = await getUserRoles(user.user_code);
  const permissions = await getUserPermissions(user.user_code);

  return {
    success: true,
    data: {
      user,
      roles,
      permissions,
    },
  };
}