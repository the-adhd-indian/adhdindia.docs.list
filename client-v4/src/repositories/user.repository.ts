// src/repositories/user.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function createUser(user: {
  id: string;
  user_code: string;
  display_name: string;
  email: string;
}) {
  return supabaseAdmin
    .from("users")
    .insert(user)
    .select()
    .single();
}

export async function findUserById(id: string) {
  return supabaseAdmin
    .from("users")
    .select("*")
    .eq("id", id)
    .single();
}

export async function findUserByCode(userCode: string) {
  return supabaseAdmin
    .from("users")
    .select("*")
    .eq("user_code", userCode)
    .single();
}

export async function findUserByEmail(email: string) {
  return supabaseAdmin
    .from("users")
    .select("*")
    .eq("email", email)
    .single();
}