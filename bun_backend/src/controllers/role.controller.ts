import { getAllRoles } from "../services/rbac.service";

export async function getRoles() {
  const roles = await getAllRoles();

  return {
    success: true,
    roles,
  };
}