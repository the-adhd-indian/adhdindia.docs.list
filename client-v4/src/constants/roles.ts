export const Roles = {
  REGISTERED: "REGISTERED",
  MODERATOR: "MODERATOR",
  ADMIN: "ADMIN",
  SUPER_ADMIN: "SUPER_ADMIN",
  SYSTEM: "SYSTEM",
} as const;

export type Role = (typeof Roles)[keyof typeof Roles];