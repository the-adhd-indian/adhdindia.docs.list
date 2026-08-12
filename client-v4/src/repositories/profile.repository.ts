// src/repositories/profile.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getProfile(userId: string) {
  return supabaseAdmin
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
}

export async function createProfile(data: any) {
  return supabaseAdmin
    .from("profiles")
    .insert(data)
    .select()
    .single();
}

export async function updateProfile(
  userId: string,
  updates: any
) {
  return supabaseAdmin
    .from("profiles")
    .update(updates)
    .eq("id", userId)
    .select()
    .single();
}