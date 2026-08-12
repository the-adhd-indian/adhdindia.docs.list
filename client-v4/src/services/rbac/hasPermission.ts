// src/services/rbac/hasPermission.ts

import * as UserRoleRepository from "@/repositories/userRole.repository";
import * as RolePermissionRepository from "@/repositories/rolePermission.repository";

export async function hasPermission(
  userCode: string,
  permissionCode: string
) {
  const { data: roles, error } =
    await UserRoleRepository.getUserRoles(userCode);

  if (error) {
    throw new Error(error.message);
  }

  if (!roles || roles.length === 0) {
    return false;
  }

  for (const role of roles) {
    const { data: permissions } =
      await RolePermissionRepository.getRolePermissions(
        role.role_code
      );

    if (
      permissions?.some(
        (p: any) =>
          p.permission_code === permissionCode
      )
    ) {
      return true;
    }
  }

  return false;
}