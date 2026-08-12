// src/lib/auth/getCurrentUser.ts

import { createClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createClient();

  // Get authenticated Supabase user
  const {
    data: { user: authUser },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !authUser) {
    return null;
  }

  // Get application user
  const { data: appUser, error: userError } = await supabase
    .from("users")
    .select("*")
    .eq("id", authUser.id)
    .single();

  if (userError || !appUser) {
    return null;
  }

  return {
    ...appUser,
    auth: authUser,
  };
}