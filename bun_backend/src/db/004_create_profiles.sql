-- Profile Table Setup query

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users
(
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    user_code CHAR(10) NOT NULL UNIQUE,
    -- user code as USR00000001 

    display_name TEXT NOT NULL,
    first_name TEXT,
    middle_name TEXT,
    last_name TEXT,
    email TEXT NOT NULL UNIQUE,
    avatar_url TEXT,
    primary_provider TEXT,
    bio TEXT,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    trust_level SMALLINT NOT NULL DEFAULT 0,
    -- trust level 0: unverified, 1: verified by 2FA or something, 2: admin

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_login_at TIMESTAMPTZ,

    CONSTRAINT chk_users_status
        CHECK (
            status IN (
                'ACTIVE',
                'SUSPENDED',
                'BANNED',
                'DELETED'
            )
        ),

    CONSTRAINT chk_users_trust
        CHECK (
            trust_level BETWEEN 0 AND 2
        )
);

CREATE INDEX idx_users_user_code
ON users(user_code);

CREATE INDEX idx_users_email
ON users(email);

CREATE INDEX idx_users_status
ON users(status);