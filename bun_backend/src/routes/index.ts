import { Elysia } from "elysia";
import { healthRoutes } from "./health.routes";
import { authRoutes } from "./auth.routes";
import { expertRoutes } from "./experts.routes";
import { authProtectedRoutes } from "./protected/auth.protected";
import { expertsProtectedRoutes } from "./protected/experts.protected";

export const routes = new Elysia()
  .use(healthRoutes)
  .use(authRoutes)
  .use(authProtectedRoutes)
  .use(expertRoutes)
  .use(expertsProtectedRoutes);
