// src/lib/auth/requirePermission.ts

import { requireUser } from "./requireUser";
import { hasPermission } from "@/services/rbac";

export async function requirePermission(
  permissionCode: string
) {
  const user = await requireUser();

  const allowed = await hasPermission(
    user.user_code,
    permissionCode
  );

  if (!allowed) {
    throw new Error("Forbidden");
  }

  return user;
}