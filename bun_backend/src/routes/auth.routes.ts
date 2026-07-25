import { Elysia } from "elysia";
import { RegisterSchema, LoginSchema } from "../models/user.model";
import { register, login, getMe } from "../controllers/auth.controller";

export const authRoutes = new Elysia({ prefix: "/auth" })
  .post("/register", register, {
    body: RegisterSchema,
    detail: {
      tags: ["Auth"],
      summary: "Register a new user",
    },
  })
  .post("/login", login, {
    body: LoginSchema,
    detail: {
      tags: ["Auth"],
      summary: "Login with email and password",
    },
  });
