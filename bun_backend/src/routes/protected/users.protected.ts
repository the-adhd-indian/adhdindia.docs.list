import { Elysia } from "elysia";

import {
  authPlugin,
  requireAuth,
  requirePermission,
} from "../../middleware/auth.middleware";

import {
  getRoles,
  getPermissions,
  addRole,
  deleteRole,
} from "../../controllers/user.controller";
import { Permissions } from "../../constants/permissions";
import { AssignRoleSchema } from "../../models/user-role.model";

export const userProtectedRoutes = new Elysia({
  prefix: "/users",
})
  .use(authPlugin)
  .guard(
    {
      beforeHandle: requireAuth,
    },
    (app) =>
      app

        .get(
          "/:user_code/roles",
          getRoles,
          {
            beforeHandle: requirePermission(Permissions.USERS_VIEW),
            detail: {
              tags: ["Users"],
              summary: "Get user roles",
            },
          }
        )

        .get(
          "/:user_code/permissions",
          getPermissions,
          {
            beforeHandle: requirePermission(Permissions.USERS_VIEW),
            detail: {
              tags: ["Users"],
              summary: "Get user permissions",
            },
          }
        )

        .post(
          "/:user_code/roles",
          addRole,
          {
            beforeHandle: requirePermission(
              Permissions.USERS_ASSIGN_ROLES
            ),
            detail: {
              tags: ["Users"],
              summary: "Assign role to user",
            },
          }
        )

        .delete(
          "/:user_code/roles/:role_code",
          deleteRole,
          {
            beforeHandle: requirePermission(
              Permissions.USERS_REMOVE_ROLES
            ),
            detail: {
              tags: ["Users"],
              summary: "Remove role from user",
            },
          }
        )
  );