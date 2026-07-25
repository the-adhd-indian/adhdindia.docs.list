export const Permissions = {
  // Doctors
  DOCTOR_VIEW: "doctor.view",
  DOCTOR_LIST: "doctor.list",
  DOCTOR_SUBMIT: "doctor.submit",
  DOCTOR_EDIT_OWN_SUBMISSION: "doctor.edit_own_submission",
  DOCTOR_WITHDRAW_SUBMISSION: "doctor.withdraw_submission",
  DOCTOR_UPDATE_SUBMIT: "doctor.update.submit",
  DOCTOR_CLAIM_SUBMIT: "doctor.claim.submit",
  DOCTOR_APPROVE: "doctor.approve",
  DOCTOR_REJECT: "doctor.reject",
  DOCTOR_ARCHIVE: "doctor.archive",
  DOCTOR_RESTORE: "doctor.restore",
  DOCTOR_EDIT_SUBMISSION: "doctor.edit_submission",
  DOCTOR_EDIT_LIVE: "doctor.edit_live",
  DOCTOR_DELETE: "doctor.delete",

  // Reviews
  REVIEW_VIEW: "review.view",
  REVIEW_SUBMIT: "review.submit",
  REVIEW_EDIT_OWN: "review.edit_own",
  REVIEW_DELETE_OWN: "review.delete_own",
  REVIEW_APPROVE: "review.approve",
  REVIEW_REJECT: "review.reject",
  REVIEW_ARCHIVE: "review.archive",
  REVIEW_RESTORE: "review.restore",
  REVIEW_EDIT: "review.edit",
  REVIEW_DELETE: "review.delete",

  // Users
  USERS_VIEW: "users.view",
  USERS_EDIT: "users.edit",
  USERS_ASSIGN_ROLES: "users.assign_roles",
  USERS_REMOVE_ROLES: "users.remove_roles",
  USERS_SUSPEND: "users.suspend",
  USERS_UNSUSPEND: "users.unsuspend",
  USERS_BAN: "users.ban",
  USERS_UNBAN: "users.unban",

  // Roles
  ROLES_VIEW: "roles.view",
  ROLES_EDIT: "roles.edit",

  // Permissions
  PERMISSIONS_VIEW: "permissions.view",
  PERMISSIONS_EDIT: "permissions.edit",

  // Dashboard
  DASHBOARD_MODERATION_VIEW: "dashboard.moderation.view",
  DASHBOARD_COMMUNITIES_VIEW: "dashboard.communities.view",
  DASHBOARD_BLOGS_VIEW: "dashboard.blogs.view",
  DASHBOARD_SEO_VIEW: "dashboard.seo.view",
  DASHBOARD_ANALYTICS_VIEW: "dashboard.analytics.view",
  DASHBOARD_USERS_VIEW: "dashboard.users.view",

  // Analytics
  ANALYTICS_DASHBOARD: "analytics.dashboard",
  ANALYTICS_EXPORT: "analytics.export",
  ANALYTICS_SEARCH_CONSOLE: "analytics.search_console",
  ANALYTICS_GOOGLE_ANALYTICS: "analytics.google_analytics",

  // Audit
  AUDIT_VIEW: "audit.view",
  AUDIT_EXPORT: "audit.export",

  // SEO
  SEO_HOME_EDIT: "seo.home.edit",
  SEO_STATIC_PAGES_EDIT: "seo.static_pages.edit",
  SEO_DOCTORS_EDIT: "seo.doctors.edit",
  SEO_COMMUNITIES_EDIT: "seo.communities.edit",
  SEO_BLOGS_EDIT: "seo.blogs.edit",
  SEO_APPS_EDIT: "seo.apps.edit",
  SEO_GLOBAL_SETTINGS: "seo.global_settings",
  SEO_REDIRECTS_EDIT: "seo.redirects.edit",
} as const;

export type Permission =
  (typeof Permissions)[keyof typeof Permissions];