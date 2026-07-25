import { getAllPermissions } from "../services/rbac.service";

export async function getPermissions() {
  const permissions = await getAllPermissions();

  return {
    success: true,
    permissions,
  };
}