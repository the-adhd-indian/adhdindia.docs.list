// src/services/permissions/getPermissions.ts

import * as PermissionRepository from "@/repositories/permission.repository";

import { requirePermission } from "@/lib/auth/requirePermission";

import { Permissions } from "@/constants/permissions";

export async function getPermissions() {
  await requirePermission(
    Permissions.PERMISSIONS_VIEW
  );

  const { data, error } =
    await PermissionRepository.getPermissions();

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
    data,
  };
}