// src/services/auth/login.ts

import { createClient } from "@/lib/supabase/server";

export async function login(body: {
    email: string;
    password: string;
}) {
  const supabase = await createClient();

  const { email, password } = body;

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    });

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
    message: "Login successful.",
    session: data.session,
    user: data.user,
  };
}