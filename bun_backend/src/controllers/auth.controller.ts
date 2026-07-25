import { supabase, supabaseAdmin } from "../db/supabase";
import { badRequest, notFound, serverError } from "../utils/errors";
import type { RegisterBody, LoginBody } from "../models/user.model";

export async function register({ body }: { body: RegisterBody }) {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: body.email,
    password: body.password,
  });

  if (authError) return badRequest(authError.message);

  const userId = authData.user?.id;
  if (!userId) return serverError("User creation failed");

  const { data, error } = await supabaseAdmin
    .from("users")
    .insert({
      id: userId,
      username: body.username,
      email: body.email,
      role: ["registered"],
    })
    .select()
    .single();

  if (error) return serverError(error.message);

  return {
    success: true,
    message: "Registration successful!",
    user: {
      id: data.id,
      username: data.username,
      email: data.email,
      role: data.role,
    },
  };
}

export async function login({ body }: { body: LoginBody }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: body.email,
    password: body.password,
  });

  if (error) return badRequest(error.message);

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
  const user = context.user;

  const { data, error } = await supabaseAdmin
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) return notFound("User not found!");

  return {
    success: true,
    user: {
      id: data.id,
      username: data.username,
      email: data.email,
      role: data.role,
    },
  };
}
