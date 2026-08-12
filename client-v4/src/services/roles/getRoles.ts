// src/services/roles/getRoles.ts

import * as RoleRepository from "@/repositories/role.repository";

import { requirePermission } from "@/lib/auth/requirePermission";

import { Permissions } from "@/constants/permissions";

export async function getRoles() {
  await requirePermission(
    Permissions.ROLES_VIEW
  );

  const { data, error } =
    await RoleRepository.getRoles();

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
    data,
  };
}