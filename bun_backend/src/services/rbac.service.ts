import { supabaseAdmin } from "../db/supabase";
import { badRequest, notFound, serverError } from "../utils/errors";

export async function getAllRoles() {
  const { data, error } = await supabaseAdmin
    .from("roles")
    .select("*")
    .order("priority");

  if (error) throw serverError(error.message);

  return data;
}

export async function getAllPermissions() {
  const { data, error } = await supabaseAdmin
    .from("permissions")
    .select("*")
    .order("module")
    .order("permission_code");

  if (error) throw serverError(error.message);

  return data;
}

export async function getUserRoles(user_code: string) {
  const { data: user, error: userError } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("user_code", user_code)
    .single();

  if (userError || !user)
    throw notFound("User not found");

  const { data, error } = await supabaseAdmin
    .from("user_roles")
    .select(`
      *,
      roles (
        id,
        role_code,
        display_name,
        description,
        priority,
        color
      )
    `)
    .eq("user_id", user.id);

  if (error)
    throw serverError(error.message);

  return data;
}

export async function getUserPermissions(user_code: string) {
  const roles = await getUserRoles(user_code);

  if (!roles.length)
    return [];

  const roleIds = roles.map((r: any) => r.role_id);

  const { data, error } = await supabaseAdmin
    .from("role_permissions")
    .select(`
      permissions (
        permission_code,
        display_name,
        module,
        description
      )
    `)
    .in("role_id", roleIds);

  if (error)
    throw serverError(error.message);

  const unique = new Map();

  for (const row of data) {
    const permission: any = row.permissions;

    if (!permission) continue;

    unique.set(permission.permission_code, permission);
  }

  return [...unique.values()];
}

export async function assignRole(
  user_code: string,
  role_code: string,
  assignedByCode: string,
  expiresAt?: string | null,
  notes?: string | null
) {

  const { data: user } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("user_code", user_code )
    .single();

  if (!user)
    throw notFound("User not found");

  const { data: role } = await supabaseAdmin
    .from("roles")
    .select("id")
    .eq("role_code", role_code)
    .single();

  if (!role)
    throw notFound("Role not found");

  const { data: assignedBy } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("user_code", assignedByCode)
    .single();

  if (!assignedBy)
    throw notFound("Assigned-by user not found");

  const { data: existing } = await supabaseAdmin
    .from("user_roles")
    .select("id")
    .eq("user_id", user.id)
    .eq("role_id", role.id)
    .maybeSingle();

  if (existing)
    throw badRequest("User already has this role");

  const { data, error } = await supabaseAdmin
    .from("user_roles")
    .insert({
      user_id: user.id,
      role_id: role.id,
      assigned_by: assignedBy.id,
      assigned_by_code: assignedByCode,
      expires_at: expiresAt ?? null,
      notes: notes ?? null,
    })
    .select()
    .single();

  if (error)
    throw serverError(error.message);

  return data;
}

export async function removeRole(
  user_code: string,
  role_code: string
) {

  const { data: user } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("user_code", user_code)
    .single();

  if (!user)
    throw notFound("User not found");

  const { data: role } = await supabaseAdmin
    .from("roles")
    .select("id")
    .eq("role_code", role_code)
    .single();

  if (!role)
    throw notFound("Role not found");

  const { error } = await supabaseAdmin
    .from("user_roles")
    .delete()
    .eq("user_id", user.id)
    .eq("role_id", role.id);

  if (error)
    throw serverError(error.message);

  return true;
}

export async function hasPermission(
  user_code: string,
  permissionCode: string
) {

  const permissions = await getUserPermissions(user_code);

  return permissions.some(
    (permission: any) =>
      permission.permission_code === permissionCode
  );
}