import { t } from "elysia";

export const RoleSchema = t.Object({
    id: t.String(),
    role_code: t.String(),
    display_name: t.String(),
    description: t.String(),
    role_category: t.String(),
    color: t.String(),
    priority: t.Number(),
    is_system: t.Boolean(),
    created_at: t.String(),
    updated_at: t.String(),
});

export type Role = typeof RoleSchema.static;