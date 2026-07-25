import {
  assignRole,
  getUserPermissions,
  getUserRoles,
  removeRole,
} from "../services/rbac.service";

export async function getRoles({ params }: any){
  const roles = await getUserRoles(params.user_code);

  return {
    success: true,
    roles: roles.map((r: any) => r.roles),
  };
}

export async function getPermissions({ params }: any) {
  const permissions = await getUserPermissions(params.user_code);

  return {
    success: true,
    permissions,
  };
}

export async function addRole({ params, body, user }: any){

  const result = await assignRole(
    params.user_code,
    body.role_code,
    user.user_code,
    body.expires_at,
    body.notes
  );

  return {
    success: true,
    message: "Role assigned successfully.",
    role: result,
  };
}

export async function deleteRole({ params }: any) {

  await removeRole(
    params.user_code,
    params.role_code
  );

  return {
    success: true,
    message: "Role removed successfully.",
  };
}