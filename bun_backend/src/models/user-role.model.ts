import {t} from "elysia";

export const UserRoleSchema = t.Object({
    id: t.String(),
    user_id: t.String(),
    role_id: t.String(),
    assigned_by: t.String(),
    assigned_by_code: t.String(),
    created_at: t.String(),
    updated_at: t.String(),
    expires_at: t.String().Optional(),
    notes: t.String().Optional(),
});

export const AssignRoleSchema = t.Object({
    role_id: t.String(),
    expires_at: t.String().Optional(),
    notes: t.String().Optional(),
});

export type UserRole = typeof UserRoleSchema.static;
export type AssignRoleBody = typeof AssignRoleSchema.static;