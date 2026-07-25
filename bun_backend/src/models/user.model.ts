import { t } from "elysia";

export const RegisterSchema = t.Object({
  username: t.String({ minLength: 3, maxLength: 50 }),
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 8 }),
});

export const LoginSchema = t.Object({
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 8 }),
});

export type RegisterBody = typeof RegisterSchema.static;
export type LoginBody = typeof LoginSchema.static;