import { Elysia } from "elysia";

import {
  authPlugin,
  requireAuth,
  requirePermission,
} from "../../middleware/auth.middleware";

import {
  getRoles,
} from "../../controllers/role.controller";
import { Permissions } from "../../constants/permissions";

export const roleProtectedRoutes = new Elysia({
  prefix: "/roles",
})
  .use(authPlugin)
  .guard(
    {
      beforeHandle: requireAuth,
    },
    (app) =>
      app.get(
        "/",
        getRoles,
        {
          beforeHandle: requirePermission(Permissions.ROLES_VIEW),
          detail: {
            tags: ["Roles"],
            summary: "Get all roles",
          },
        }
      )
  );