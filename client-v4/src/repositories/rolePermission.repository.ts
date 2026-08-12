// src/repositories/rolePermission.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getRolePermissions(
  roleCode: string
) {
  return supabaseAdmin
    .from("role_permissions")
    .select(`
      *,
      permissions(*)
    `)
    .eq("role_code", roleCode);
}

export async function assignPermission(
  data: {
    role_code: string;
    permission_code: string;
  }
) {
  return supabaseAdmin
    .from("role_permissions")
    .insert(data)
    .select()
    .single();
}

export async function removePermission(
  roleCode: string,
  permissionCode: string
) {
  return supabaseAdmin
    .from("role_permissions")
    .delete()
    .eq("role_code", roleCode)
    .eq("permission_code", permissionCode);
}