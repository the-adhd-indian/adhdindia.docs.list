// src/repositories/permission.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getPermissions() {
  return supabaseAdmin
    .from("permissions")
    .select("*")
    .order("display_name");
}

export async function getPermissionByCode(
  permissionCode: string
) {
  return supabaseAdmin
    .from("permissions")
    .select("*")
    .eq("permission_code", permissionCode)
    .single();
}