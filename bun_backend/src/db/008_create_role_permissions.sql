-- Role Permissions Table Setup Query

CREATE TABLE IF NOT EXISTS role_permissions
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    role_id UUID NOT NULL
        REFERENCES roles(id)
        ON DELETE CASCADE,

    permission_id UUID NOT NULL
        REFERENCES permissions(id)
        ON DELETE CASCADE,

    description TEXT,

    created_by UUID
        REFERENCES users(id),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    notes TEXT,

    CONSTRAINT uq_role_permission
        UNIQUE(role_id, permission_id)
);

CREATE INDEX idx_role_permissions_role
ON role_permissions(role_id);

CREATE INDEX idx_role_permissions_permission
ON role_permissions(permission_id);

CREATE POLICY "Anyone can read role permissions"
ON role_permissions
FOR SELECT
USING (true);