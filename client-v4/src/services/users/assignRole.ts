// src/services/users/assignRole.ts

import * as UserRepository from "@/repositories/user.repository";
import * as UserRoleRepository from "@/repositories/userRole.repository";

import { requirePermission } from "@/lib/auth/requirePermission";

import { Permissions } from "@/constants/permissions";

export async function assignRole(
  userCode: string,
  roleCode: string
) {
  const currentUser = await requirePermission(
    Permissions.USERS_ASSIGN_ROLES
  );

  const { data: user } =
    await UserRepository.findUserByCode(userCode);

  if (!user) {
    throw new Error("User not found.");
  }

  const result =
    await UserRoleRepository.assignRole({
      user_code: userCode,
      role_code: roleCode,
      assigned_by: currentUser.user_code,
    });

  return {
    success: true,
    data: result.data,
  };
}