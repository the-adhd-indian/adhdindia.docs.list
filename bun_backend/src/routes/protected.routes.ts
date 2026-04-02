import { Elysia } from "elysia";
import { authPlugin } from "../middleware/auth.middleware";
import { getMe } from "../controllers/auth.controller";

export const protectedRoutes = new Elysia({ prefix: "/auth" })
  .use(authPlugin)
  .guard(
    { beforeHandle: ({ user, set }: any) => {
        if (!user) {
          set.status = 401;
          return { success: false, message: "Unauthorized!" };
        }
      },
    },
    (app) => app
      .get("/me", getMe, {
        detail: { tags: ["Auth"], summary: "Get current user (protected)" },
      })
      // future routes just go here 👇
      // .get("/profile", getProfile)
      // .put("/update", updateUser)
  );