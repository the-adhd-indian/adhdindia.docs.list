-- Permission Table Setup query

CREATE TABLE IF NOT EXISTS permissions
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    permission_code TEXT NOT NULL UNIQUE,
    module TEXT NOT NULL,
    permission_group TEXT,
    display_name TEXT NOT NULL,
    description TEXT,
    priority INTEGER NOT NULL DEFAULT 0,
    is_system BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_permissions_code
ON permissions(permission_code);

CREATE INDEX idx_permissions_module
ON permissions(module);

CREATE INDEX idx_permissions_group
ON permissions(permission_group);

CREATE POLICY "Anyone can read permissions"
ON permissions
FOR SELECT
USING (true);