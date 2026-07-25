import {t} from "elysia";

export const PermissionSchema = t.Object({
    id: t.String(),
    permission_code: t.String(),
    module: t.String(),
    display_name: t.String(),
    description: t.String(),
    permission_group: t.String(),
    priority: t.Number(),
    is_system: t.Boolean(),
    created_at: t.String(),
    updated_at: t.String(),
});


export type Permission = typeof PermissionSchema.static;