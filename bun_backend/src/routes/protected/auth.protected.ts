import { Elysia } from "elysia";
import { authPlugin, requireAuth } from "../../middleware/auth.middleware";
import { getMe } from "../../controllers/auth.controller";

export const authProtectedRoutes = new Elysia({ prefix: "/auth" })
  .use(authPlugin)
  .guard(
    { beforeHandle: requireAuth },
    (app) => app
      .get("/me", getMe, {
        detail: { tags: ["Auth"], summary: "Get current user" },
      })
  );