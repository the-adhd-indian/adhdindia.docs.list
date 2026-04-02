import { Elysia } from "elysia";
import { healthRoutes } from "./health.routes";
import { authRoutes } from "./auth.routes";
import { protectedRoutes } from "./protected.routes";

export const routes = new Elysia()
  .use(healthRoutes)
  .use(authRoutes)
  .use(protectedRoutes);
