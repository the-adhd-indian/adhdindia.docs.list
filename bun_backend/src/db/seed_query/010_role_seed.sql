-- Role Seed query

INSERT INTO roles
(role_code, display_name, description, role_category, color, priority, is_system)
VALUES

('REGISTERED', 'Registered User', 'Default registered user', 'System', '#6B7280', 1, TRUE),

('MODERATOR', 'Moderator', 'Moderates content', 'Moderation', '#2563EB', 100, TRUE),

('ADMIN', 'Administrator', 'Administrative access', 'Administration', '#EA580C', 900, TRUE),

('SUPER_ADMIN', 'Super Administrator', 'Full platform access', 'Administration', '#DC2626', 1000, TRUE)

ON CONFLICT (role_code) DO NOTHING;