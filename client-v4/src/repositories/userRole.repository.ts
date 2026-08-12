// src/repositories/userRole.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function assignRole(data: {
  user_code: string;
  role_code: string;
  assigned_by: string;
}) {
  return supabaseAdmin
    .from("user_roles")
    .insert(data)
    .select()
    .single();
}

export async function removeRole(
  userCode: string,
  roleCode: string
) {
  return supabaseAdmin
    .from("user_roles")
    .delete()
    .eq("user_code", userCode)
    .eq("role_code", roleCode);
}

export async function getUserRoles(
  userCode: string
) {
  return supabaseAdmin
    .from("user_roles")
    .select(`
      *,
      roles(*)
    `)
    .eq("user_code", userCode);
}