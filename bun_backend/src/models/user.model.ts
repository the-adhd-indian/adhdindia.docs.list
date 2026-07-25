import { t } from "elysia";

export const RegisterSchema = t.Object({
  display_name: t.String({ minLength: 3, maxLength: 50 }),
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 8 }),
});

export const LoginSchema = t.Object({
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 8 }),
});

export const UserSchema = t.Object({
  id: t.String(),
  user_code: t.String(),
  display_name: t.String(),
  first_name: t.String(),
  middle_name: t.String(),
  last_name: t.String(),
  email: t.String({ format: "email" }),
  avatar_url: t.String(),
  primary_provider: t.String(),
  bio: t.String(),
  status: t.String(),
  trust_level: t.Number(),
  created_at: t.String(),
  updated_at: t.String(),
  last_login_at: t.String(),
});

export const UpdateProfileSchema = t.Object({
  display_name: t.Optional(t.String({ minLength: 3, maxLength: 50 })),
  first_name: t.Optional(t.String()),
  middle_name: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  avatar_url: t.Optional(t.String()),
  bio: t.Optional(t.String()),
});

export type RegisterBody = typeof RegisterSchema.static;
export type LoginBody = typeof LoginSchema.static;
export type User = typeof UserSchema.static;
export type UpdateProfileBody = typeof UpdateProfileSchema.static;