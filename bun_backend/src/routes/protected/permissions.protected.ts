import { Elysia } from "elysia";

import {
  authPlugin,
  requireAuth,
  requirePermission,
} from "../../middleware/auth.middleware";

import {
  getPermissions,
} from "../../controllers/permission.controller";
import { Permissions } from "../../constants/permissions";

export const permissionProtectedRoutes = new Elysia({
  prefix: "/permissions",
})
  .use(authPlugin)
  .guard(
    {
      beforeHandle: requireAuth,
    },
    (app) =>
      app.get(
        "/",
        getPermissions,
        {
          beforeHandle: requirePermission(Permissions.PERMISSIONS_VIEW),
          detail: {
            tags: ["Permissions"],
            summary: "Get all permissions",
          },
        }
      )
  );