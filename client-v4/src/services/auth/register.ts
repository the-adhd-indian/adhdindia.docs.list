// src/services/auth/register.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

import * as UserRepository from "@/repositories/user.repository";
import * as UserRoleRepository from "@/repositories/userRole.repository";

import { Roles } from "@/constants/roles";
import { generateCode } from "@/utils/helpers";

export async function register(body: {
  display_name: string;
  email: string;
  password: string;
}) {
  const { display_name, email, password } = body;

  // Create Supabase Auth user
  const { data: authData, error: authError } =
    await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

  if (authError) {
    throw new Error(authError.message);
  }

  if (!authData.user) {
    throw new Error("Failed to create auth user.");
  }

  const userCode = await generateCode(
    "USR",
    "user_code_seq"
  );

  const { data: user, error: userError } =
    await UserRepository.createUser({
      id: authData.user.id,
      user_code: userCode,
      display_name,
      email,
    });

  if (userError) {
    throw new Error(userError.message);
  }

  await UserRoleRepository.assignRole({
    user_code: userCode,
    role_code: Roles.REGISTERED,
    assigned_by: "SYSTEM",
  });

  return {
    success: true,
    message: "Registration successful.",
    user,
  };
}