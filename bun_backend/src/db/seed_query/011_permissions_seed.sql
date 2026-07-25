-- Permissions Seed query

INSERT INTO permissions
(permission_code, module, permission_group, display_name, priority, is_system)

VALUES

-- ===========================================================
-- Doctors
-- ===========================================================

('doctor.view','Doctors','Doctors','View Doctor',1,TRUE),
('doctor.list','Doctors','Doctors','List Doctors',2,TRUE),
('doctor.submit','Doctors','Doctors','Submit Doctor',3,TRUE),
('doctor.edit_own_submission','Doctors','Doctors','Edit Own Submission',4,TRUE),
('doctor.withdraw_submission','Doctors','Doctors','Withdraw Own Submission',5,TRUE),
('doctor.update.submit','Doctors','Doctors','Submit Update',6,TRUE),
('doctor.claim.submit','Doctors','Doctors','Submit Claim',7,TRUE),
('doctor.approve','Doctors','Moderation','Approve Doctor',100,TRUE),
('doctor.reject','Doctors','Moderation','Reject Doctor',101,TRUE),
('doctor.archive','Doctors','Moderation','Archive Doctor',102,TRUE),
('doctor.restore','Doctors','Moderation','Restore Doctor',103,TRUE),
('doctor.edit_submission','Doctors','Moderation','Edit Submission',104,TRUE),
('doctor.edit_live','Doctors','Administration','Edit Live Doctor',200,TRUE),
('doctor.delete','Doctors','Administration','Delete Doctor',201,TRUE),

-- ===========================================================
-- Reviews
-- ===========================================================

('review.view','Reviews','Reviews','View Reviews',1,TRUE),
('review.submit','Reviews','Reviews','Submit Review',2,TRUE),
('review.edit_own','Reviews','Reviews','Edit Own Review',3,TRUE),
('review.delete_own','Reviews','Reviews','Delete Own Review',4,TRUE),
('review.approve','Reviews','Moderation','Approve Review',100,TRUE),
('review.reject','Reviews','Moderation','Reject Review',101,TRUE),
('review.archive','Reviews','Moderation','Archive Review',102,TRUE),
('review.restore','Reviews','Moderation','Restore Review',103,TRUE),
('review.edit','Reviews','Moderation','Edit Review',104,TRUE),
('review.delete','Reviews','Administration','Delete Review',200,TRUE),

-- ===========================================================
-- Users
-- ===========================================================

('users.view','Users','Users','View Users',1,TRUE),
('users.edit','Users','Users','Edit Users',2,TRUE),
('users.assign_roles','Users','Users','Assign Roles',3,TRUE),
('users.remove_roles','Users','Users','Remove Roles',4,TRUE),
('users.suspend','Users','Moderation','Suspend Users',5,TRUE),
('users.unsuspend','Users','Moderation','Unsuspend Users',6,TRUE),
('users.ban','Users','Moderation','Ban Users',7,TRUE),
('users.unban','Users','Moderation','Unban Users',8,TRUE),

-- ===========================================================
-- Roles & Permissions
-- ===========================================================

('roles.view','Users','Roles','View Roles',1,TRUE),
('roles.edit','Users','Roles','Edit Roles',2,TRUE),

('permissions.view','Users','Permissions','View Permissions',1,TRUE),
('permissions.edit','Users','Permissions','Edit Permissions',2,TRUE),

-- ===========================================================
-- Analytics
-- ===========================================================

('analytics.dashboard','Analytics','Analytics','View Dashboard',1,TRUE),
('analytics.export','Analytics','Analytics','Export Analytics',2,TRUE),
('analytics.search_console','Analytics','Analytics','Search Console',3,TRUE),
('analytics.google_analytics','Analytics','Analytics','Google Analytics',4,TRUE),

-- ===========================================================
-- Dashboard
-- ===========================================================

('dashboard.moderation.view','Dashboard','Dashboard','Moderation Dashboard',1,TRUE),
('dashboard.communities.view','Dashboard','Dashboard','Communities Dashboard',2,TRUE),
('dashboard.blogs.view','Dashboard','Dashboard','Blogs Dashboard',3,TRUE),
('dashboard.seo.view','Dashboard','Dashboard','SEO Dashboard',4,TRUE),
('dashboard.analytics.view','Dashboard','Dashboard','Analytics Dashboard',5,TRUE),
('dashboard.users.view','Dashboard','Dashboard','Users Dashboard',6,TRUE),

-- ===========================================================
-- Audit
-- ===========================================================

('audit.view','Audit','Audit','View Audit Logs',1,TRUE),
('audit.export','Audit','Audit','Export Audit Logs',2,TRUE)

ON CONFLICT (permission_code) DO NOTHING;