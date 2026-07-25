-- Roles Table Setup Query (including RLS)

CREATE TABLE IF NOT EXISTS roles
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role_code TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    description TEXT,
    role_category TEXT,
    color TEXT,
    priority INTEGER NOT NULL DEFAULT 0,
    is_system BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_roles_code
ON roles(role_code);

CREATE INDEX idx_roles_category
ON roles(role_category);

CREATE POLICY "Anyone can read roles"
ON roles
FOR SELECT
USING (true);