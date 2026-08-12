// src/repositories/role.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getRoles() {
  return supabaseAdmin
    .from("roles")
    .select("*")
    .order("display_name");
}

export async function getRoleByCode(roleCode: string) {
  return supabaseAdmin
    .from("roles")
    .select("*")
    .eq("role_code", roleCode)
    .single();
}