// src/services/rbac/getUserRoles.ts

import * as UserRoleRepository from "@/repositories/userRole.repository";

export async function getUserRoles(
  userCode: string
) {
  const { data, error } =
    await UserRoleRepository.getUserRoles(userCode);

  if (error) {
    throw new Error(error.message);
  }

  return data;
}