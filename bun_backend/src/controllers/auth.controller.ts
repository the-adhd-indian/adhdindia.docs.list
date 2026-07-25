import { supabase, supabaseAdmin } from "../db/supabase";
import { badRequest, notFound, serverError } from "../utils/errors";
import type { RegisterBody, LoginBody } from "../models/user.model";
import {
  assignRole,
  getUserPermissions,
  getUserRoles,
} from "../services/rbac.service";
import { Roles } from "../constants/roles";
import { generateCode } from "../utils/helpers";


export async function register({ body }: { body: RegisterBody }) {
  // Create Auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: body.email,
    password: body.password,
  });

  console.log("authData", authData);

  if (authError){
    console.log("authError", authError);
    return badRequest(authError.message);
    
  }
  
  if (!authData.user){
    throw serverError("User creation failed");
  }

  const userCode = await generateCode(
    "USR",
    "user_code_seq"
  );

  // Create user in public.users table
  const { data, error } = await supabaseAdmin
    .from("users")
    .insert({
      id: authData.user?.id,
      user_code: userCode,
      display_name: body.display_name,
      email: body.email,
    })
    .select()
    .single();

  if (error) throw serverError(error.message);

  // Assign REGISTERED role

  await assignRole(
    data.user_code,
    Roles.REGISTERED,
    'USR0004',
  );

  return {
    success: true,
    message: "Registration successful!",
    user: {
      id: data.id,
      user_code: data.user_code,
      display_name: data.display_name,
      email: data.email,
    },
  };
}


export async function login({ body }: { body: LoginBody }) {
  const { data, error } = 
    await supabase.auth.signInWithPassword({
      email: body.email,
      password: body.password,
    });

  if (error) throw badRequest(error.message);

  return {
    success: true,
    message: "Login successful!",
    session: {
      access_token: data.session?.access_token,
      refresh_token: data.session?.refresh_token,
    },
    user: {
      id: data.user?.id,
      email: data.user?.email,
    },
  };
}

export async function getMe(context: any) {
  const authUser = context.user;

  const { data, error } = await supabaseAdmin
    .from("users")
    .select("*")
    .eq("id", authUser.id)
    .single();

  if (error || !data) throw notFound("User not found!");

  const roles = await getUserRoles(data.user_code);

  const permissions = await getUserPermissions(data.user_code);

  return {
    success: true,
    user: {
      id: data.id,
      user_code: data.user_code,
      display_name: data.display_name,
      email: data.email,
      avatar_url: data.avatar_url,
      created_at: data.created_at,
    },
    roles: roles.map((role: any) => ({
      role_code: role.roles.role_code,
      display_name: role.roles.display_name,
    })),
    permissions: permissions.map((perm: any) => ({
      permission_code: perm.permission_code,
      display_name: perm.display_name,
    })),
  };
}
