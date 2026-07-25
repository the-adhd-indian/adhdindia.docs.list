import { Elysia } from "elysia";

import { healthRoutes } from "./health.routes";
import { authRoutes } from "./auth.routes";
import { expertRoutes } from "./experts.routes";

import { authProtectedRoutes } from "./protected/auth.protected";
import { expertsProtectedRoutes } from "./protected/experts.protected";


import { userProtectedRoutes } from "./protected/users.protected";
import { roleProtectedRoutes } from "./protected/roles.protected";
import { permissionProtectedRoutes } from "./protected/permissions.protected";

export const routes = new Elysia()
  .use(healthRoutes)
  
  // Public
  .use(authRoutes)
  .use(expertRoutes)

  // Protected
  .use(authProtectedRoutes)
  .use(expertsProtectedRoutes)
  .use(userProtectedRoutes)
  .use(roleProtectedRoutes)
  .use(permissionProtectedRoutes);
