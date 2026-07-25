-- ROLE_PERMISSIONS SEED QUERY


-- =====================================================
-- REGISTERED
-- =====================================================

INSERT INTO role_permissions (role_id, permission_id)

SELECT
r.id,
p.id

FROM roles r
JOIN permissions p
ON p.permission_code IN (

'doctor.view',
'doctor.list',
'doctor.submit',
'doctor.edit_own_submission',
'doctor.withdraw_submission',
'doctor.update.submit',
'doctor.claim.submit',

'review.view',
'review.submit',
'review.edit_own',
'review.delete_own'

)

WHERE r.role_code='REGISTERED'

ON CONFLICT DO NOTHING;



-- =====================================================
-- MODERATOR
-- =====================================================

INSERT INTO role_permissions (role_id, permission_id)

SELECT
r.id,
p.id

FROM roles r
JOIN permissions p
ON p.permission_code IN (

'doctor.view',
'doctor.list',
'doctor.submit',
'doctor.edit_own_submission',
'doctor.withdraw_submission',
'doctor.update.submit',
'doctor.claim.submit',
'doctor.approve',
'doctor.reject',
'doctor.archive',
'doctor.restore',
'doctor.edit_submission',

'review.view',
'review.submit',
'review.edit_own',
'review.delete_own',
'review.approve',
'review.reject',
'review.archive',
'review.restore',
'review.edit',

'analytics.dashboard',

'dashboard.moderation.view',

'audit.view'

)

WHERE r.role_code='MODERATOR'

ON CONFLICT DO NOTHING;


-- =====================================================
-- ADMIN
-- =====================================================

INSERT INTO role_permissions (role_id, permission_id)

SELECT
r.id,
p.id

FROM roles r
JOIN permissions p
ON p.permission_code LIKE '%'

WHERE r.role_code='ADMIN'

AND p.permission_code NOT IN (

'roles.edit',
'permissions.edit'

)

ON CONFLICT DO NOTHING;


-- =====================================================
-- SUPER ADMIN
-- =====================================================

INSERT INTO role_permissions (role_id, permission_id)

SELECT
r.id,
p.id

FROM roles r
CROSS JOIN permissions p

WHERE r.role_code='SUPER_ADMIN'

ON CONFLICT DO NOTHING;