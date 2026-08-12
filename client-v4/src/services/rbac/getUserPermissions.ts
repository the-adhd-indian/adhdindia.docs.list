// src/services/rbac/hasPermission.ts

import * as UserRoleRepository from "@/repositories/userRole.repository";
import * as RolePermissionRepository from "@/repositories/rolePermission.repository";

export async function getUserPermissions(
  userCode: string
) {
  const { data: roles, error } =
    await UserRoleRepository.getUserRoles(userCode);

  if (error) {
    throw new Error(error.message);
  }

  const permissions = [];

  for (const role of roles ?? []) {
    const { data } =
      await RolePermissionRepository.getRolePermissions(
        role.role_code
      );

    permissions.push(...(data ?? []));
  }

  return permissions;
}