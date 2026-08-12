# Next.js Backend Migration & Product Roadmap

> Status: 🟨 In Progress
>
> Current Milestone: **Milestone 1 — Next.js Backend Migration**
>
> Migration:
>
> Bun + Elysia + Supabase
>
> →
>
> Next.js App Router + Payload CMS + Supabase

---

# 1. Goal

Migrate the existing Bun/Elysia backend into the existing Next.js application while preserving the current business logic.

The project will then evolve into a unified Next.js application with:

* Public frontend
* Backend API
* Supabase integration
* Payload CMS
* Admin dashboard
* Moderation workflows
* RBAC
* SEO management
* Communications
* Communities
* Blogs
* Analytics
* Testing throughout development

The migration is **not intended to be a perfect rewrite**.

The priority is:

1. Preserve working business logic.
2. Establish a clear and understandable architecture.
3. Get the application working end-to-end.
4. Add Payload CMS.
5. Add the administrative and moderation systems.
6. Refactor only where necessary.

---

# 2. Target Architecture

```text
                           Browser
                              │
                              ▼
                       ┌─────────────┐
                       │   Next.js   │
                       │             │
                       │ App Router  │
                       │ Components  │
                       │ Pages       │
                       └──────┬──────┘
                              │
             ┌────────────────┼────────────────┐
             │                │                │
             ▼                ▼                ▼
       Server Components  Route Handlers   Server Actions
             │                │                │
             └────────────────┼────────────────┘
                              │
                              ▼
                       ┌─────────────┐
                       │  Services   │
                       │             │
                       │ Business    │
                       │ Logic       │
                       └──────┬──────┘
                              │
                              ▼
                       ┌─────────────┐
                       │Repositories │
                       │             │
                       │ DB Queries  │
                       └──────┬──────┘
                              │
                 ┌────────────┴────────────┐
                 ▼                         ▼
           Supabase/Postgres          Payload CMS
                 │                         │
                 └────────────┬────────────┘
                              ▼
                         PostgreSQL
```

Payload will primarily power the **internal/admin side**, while the existing Next.js application continues to power the public-facing experience.

---

# 3. Layer Responsibilities

## App Router

Responsible for:

* Pages
* Layouts
* Server Components
* Client Components
* Route Handlers
* Server Actions
* Public UI
* Dashboard UI

---

## Services

Responsible for:

* Business logic
* Workflows
* Permission checks
* Validation orchestration
* Combining repository calls
* Transforming database data into API/application data

---

## Repositories

Responsible for:

* Supabase queries
* PostgreSQL queries
* CRUD operations
* Database abstraction

Repositories should not contain business workflows.

---

## Payload

Responsible for:

* Admin CMS
* Admin CRUD
* Admin authentication
* Admin access control
* Content management
* Media
* Moderation UI
* SEO management
* CMS-managed content

---

## Lib

Responsible for infrastructure:

* Supabase clients
* Authentication helpers
* Environment handling
* Payload integration
* Other infrastructure utilities

---

## Constants

Responsible for shared constants:

* Roles
* Permissions
* Status values
* Other domain constants

---

## Types

Responsible for:

* TypeScript types
* DTOs
* Shared interfaces
* API response types

---

## Utils

Responsible for reusable utilities that are not domain-specific.

---

# 4. Project Structure

Current and planned structure:

```text
client-v4/
│
├── docs/
│   ├── architecture.md
│   ├── authentication.md
│   ├── api.md
│   ├── database.md
│   ├── testing.md
│   ├── roadmap.md
│   ├── migration-nextjs.md
│   ├── payload.md
│   ├── moderation.md
│   ├── seo.md
│   ├── communications.md
│   └── deployment.md
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   │   └── route.ts
│   │   │   │   ├── register/
│   │   │   │   │   └── route.ts
│   │   │   │   └── me/
│   │   │   │       └── route.ts
│   │   │   │
│   │   │   ├── experts/
│   │   │   │   ├── search/
│   │   │   │   │   └── route.ts
│   │   │   │   ├── filter/
│   │   │   │   │   └── route.ts
│   │   │   │   ├── add/
│   │   │   │   │   └── route.ts
│   │   │   │   └── [slug]/
│   │   │   │       ├── route.ts
│   │   │   │       └── reviews/
│   │   │   │           └── route.ts
│   │   │   │
│   │   │   ├── users/
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── roles/
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── permissions/
│   │   │   │   └── ...
│   │   │   │
│   │   │   └── health/
│   │   │       └── route.ts
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── auth/
│   │   │   ├── experts/
│   │   │   ├── reviews/
│   │   │   ├── dashboard/
│   │   │   ├── forms/
│   │   │   ├── communities/
│   │   │   ├── blogs/
│   │   │   └── shared/
│   │   │
│   │   ├── auth/
│   │   ├── expert/
│   │   ├── blog/
│   │   ├── community/
│   │   ├── tools/
│   │   ├── admin/
│   │   └── ...
│   │
│   ├── constants/
│   │   ├── permissions.ts
│   │   ├── roles.ts
│   │   └── ...
│   │
│   ├── context/
│   │
│   ├── hooks/
│   │
│   ├── lib/
│   │   ├── auth/
│   │   │   ├── getCurrentUser.ts
│   │   │   ├── requireUser.ts
│   │   │   └── requirePermission.ts
│   │   │
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   └── admin.ts
│   │   │
│   │   ├── payload/
│   │   └── env.ts
│   │
│   ├── repositories/
│   │   ├── user.repository.ts
│   │   ├── profile.repository.ts
│   │   ├── expert.repository.ts
│   │   ├── review.repository.ts
│   │   ├── role.repository.ts
│   │   ├── permission.repository.ts
│   │   ├── userRole.repository.ts
│   │   └── rolePermission.repository.ts
│   │
│   ├── services/
│   │   ├── auth/
│   │   │   ├── register.ts
│   │   │   ├── login.ts
│   │   │   └── me.ts
│   │   │
│   │   ├── experts/
│   │   │   ├── searchExperts.ts
│   │   │   ├── getExpert.ts
│   │   │   ├── createExpert.ts
│   │   │   ├── getFilters.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── reviews/
│   │   │   ├── createReview.ts
│   │   │   ├── getReviews.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── users/
│   │   │   ├── assignRole.ts
│   │   │   ├── removeRole.ts
│   │   │   ├── getRoles.ts
│   │   │   ├── getPermissions.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── roles/
│   │   │   ├── getRoles.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── permissions/
│   │   │   ├── getPermissions.ts
│   │   │   └── index.ts
│   │   │
│   │   └── rbac/
│   │       ├── hasPermission.ts
│   │       ├── getUserRoles.ts
│   │       ├── getUserPermissions.ts
│   │       └── index.ts
│   │
│   ├── payload/
│   │   ├── collections/
│   │   ├── globals/
│   │   ├── access/
│   │   ├── hooks/
│   │   ├── fields/
│   │   ├── blocks/
│   │   └── seed/
│   │
│   ├── types/
│   │   ├── auth.ts
│   │   ├── user.ts
│   │   ├── role.ts
│   │   ├── permission.ts
│   │   ├── expert.ts
│   │   └── review.ts
│   │
│   ├── utils/
│   │
│   ├── validations/
│   │
│   └── styles/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── payload.config.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

# 5. Milestone Roadmap

## Milestone 1 — Next.js Backend Migration

Status: 🟨 In Progress

Goal:

> Remove the dependency on the Bun backend and make Next.js capable of serving the existing application backend.

---

### 1.1 Infrastructure

Status: ✅ Complete

#### `src/lib/`

```text
lib/
├── env.ts
│
├── supabase/
│   ├── client.ts
│   ├── server.ts
│   └── admin.ts
│
└── auth/
    ├── getCurrentUser.ts
    ├── requireUser.ts
    └── requirePermission.ts
```

* [x] Environment handling
* [x] Staging/production database selection
* [x] Supabase browser client
* [x] Supabase server client
* [x] Supabase admin client
* [x] Current-user helper
* [x] Authentication guard
* [x] Permission guard

---

### 1.2 Constants

Status: ✅ Complete

```text
src/constants/

permissions.ts
roles.ts
```

* [x] Roles
* [x] Permissions
* [x] Supabase nomenclature aligned

---

### 1.3 Repositories

Status: 🟨 Complete / Verify

```text
src/repositories/

user.repository.ts
profile.repository.ts
expert.repository.ts
review.repository.ts
role.repository.ts
permission.repository.ts
userRole.repository.ts
rolePermission.repository.ts
```

* [x] User
* [x] Profile
* [x] Expert
* [x] Review
* [x] Role
* [x] Permission
* [x] User roles
* [x] Role permissions
* [ ] Final compile/integration verification

---

### 1.4 Services

Status: 🟨 In Progress

#### Authentication

```text
src/services/auth/

register.ts
login.ts
me.ts
```

* [x] register
* [x] login
* [x] me

#### RBAC

```text
src/services/rbac/

hasPermission.ts
getUserRoles.ts
getUserPermissions.ts
index.ts
```

* [x] hasPermission
* [x] getUserRoles
* [x] getUserPermissions
* [x] index

#### Experts

```text
src/services/experts/

searchExperts.ts
getExpert.ts
createExpert.ts
getFilters.ts
index.ts
```

* [x] searchExperts
* [x] getExpert
* [x] createExpert
* [ ] getFilters
* [ ] index

#### Reviews

```text
src/services/reviews/

createReview.ts
getReviews.ts
index.ts
```

* [ ] createReview
* [ ] getReviews
* [ ] index

#### Users

```text
src/services/users/

assignRole.ts
removeRole.ts
getRoles.ts
getPermissions.ts
index.ts
```

* [x] assignRole
* [x] removeRole
* [x] getRoles
* [x] getPermissions
* [x] index

#### Roles

```text
src/services/roles/

getRoles.ts
index.ts
```

* [x] getRoles
* [ ] index

#### Permissions

```text
src/services/permissions/

getPermissions.ts
index.ts
```

* [x] getPermissions
* [ ] index

---

### 1.5 Types

Status: ⬜ To Complete

```text
src/types/

auth.ts
user.ts
role.ts
permission.ts
expert.ts
review.ts
```

* [ ] Auth types
* [ ] User types
* [ ] Role types
* [ ] Permission types
* [ ] Expert types
* [ ] Review types

These can be tightened after the migration logic is working.

---

### 1.6 API Route Handlers

Status: ⬜ Not Started

```text
src/app/api/

auth/
├── login/
│   └── route.ts
├── register/
│   └── route.ts
└── me/
    └── route.ts

experts/
├── search/
│   └── route.ts
├── filter/
│   └── route.ts
├── add/
│   └── route.ts
└── [slug]/
    ├── route.ts
    └── reviews/
        └── route.ts

users/
└── ...

roles/
└── ...

permissions/
└── ...

health/
└── route.ts
```

* [ ] Auth routes
* [ ] Expert routes
* [ ] Review routes
* [ ] User routes
* [ ] Role routes
* [ ] Permission routes
* [ ] Health route

---

### 1.7 Migration Verification

Status: ⬜ Not Started

* [ ] Register works
* [ ] Login works
* [ ] `/auth/me` works
* [ ] RBAC works
* [ ] Expert search works
* [ ] Expert filters work
* [ ] Expert details work
* [ ] Expert submission works
* [ ] Review submission works
* [ ] User role APIs work
* [ ] User permission APIs work
* [ ] Existing frontend works against Next.js API
* [ ] Bun backend no longer required

---

### 1.8 Milestone 1 Tests

Status: ⬜ Not Started

Tests begin **immediately after the migration is functionally complete**.

#### Unit

```text
tests/unit/

services/
├── auth/
├── experts/
├── reviews/
├── users/
└── rbac/
```

* [ ] Auth service tests
* [ ] RBAC service tests
* [ ] Expert service tests
* [ ] Review service tests

#### Integration

```text
tests/integration/

api/
├── auth/
├── experts/
├── reviews/
├── users/
└── rbac/
```

* [ ] Authentication API
* [ ] Expert API
* [ ] Review API
* [ ] RBAC API

#### E2E

```text
tests/e2e/

auth/
experts/
reviews/
```

* [ ] Registration
* [ ] Login
* [ ] Expert search
* [ ] Expert details
* [ ] Review submission

---

# Milestone 1 Definition of Done

```text
Next.js
    ↓
Services
    ↓
Repositories
    ↓
Supabase
```

works without:

```text
Bun
Elysia
```

and the existing frontend can use the Next.js backend successfully.

---

# Milestone 2 — Payload CMS Integration

Status: ⬜ Planned

Goal:

> Introduce Payload as the internal CMS/admin foundation.

### Installation

```text
src/payload/

payload.config.ts
```

* [ ] Install Payload
* [ ] Configure Payload
* [ ] Connect to PostgreSQL
* [ ] Configure admin authentication
* [ ] Configure media storage

### Collections

```text
src/payload/collections/

Users.ts
Experts.ts
Reviews.ts
Roles.ts
Permissions.ts
Media.ts
```

Later:

```text
Cities.ts
Settings.ts
```

### Access Control

```text
src/payload/access/

isAdmin.ts
isModerator.ts
hasPermission.ts
```

* [ ] Admin access
* [ ] Moderator access
* [ ] Permission-based access

### Hooks

```text
src/payload/hooks/

beforeChange/
afterChange/
afterDelete/
```

* [ ] Initial hooks
* [ ] Data synchronization where necessary

### Tests

* [ ] Collection tests
* [ ] Access-control tests
* [ ] Hook tests
* [ ] Admin authentication tests

---

# Milestone 3 — Admin Dashboard

Status: ⬜ Planned

Goal:

> Give moderators and admins a proper operational dashboard.

### Dashboard

```text
src/app/admin/

page.tsx
layout.tsx

dashboard/
experts/
reviews/
users/
roles/
permissions/
settings/
```

### UI Components

```text
src/app/components/dashboard/

Sidebar.tsx
DashboardHeader.tsx
StatsCard.tsx
DataTable.tsx
StatusBadge.tsx
FilterBar.tsx
ActionMenu.tsx
```

### Modules

* [ ] Dashboard
* [ ] Experts
* [ ] Reviews
* [ ] Users
* [ ] Roles
* [ ] Permissions
* [ ] Settings

### Role-based navigation

* [ ] Admin sees admin modules
* [ ] Moderator sees moderation modules
* [ ] Restricted modules hidden
* [ ] Direct URL access protected too

### Tests

* [ ] Dashboard rendering
* [ ] Sidebar permissions
* [ ] Module access
* [ ] Admin access
* [ ] Moderator access

---

# Milestone 4 — Submission & Moderation Workflow

Status: ⬜ Planned

Goal:

> Make all user-submitted information go through a controlled workflow before becoming public.

---

## Expert submissions

```text
Draft
 ↓
Pending
 ↓
Approved
 ↓
Published
```

Alternative:

```text
Pending
 ↓
Rejected
```

---

## Review submissions

```text
Submitted
 ↓
Pending
 ↓
Approved
 ↓
Published
```

---

## Update requests

* [ ] Expert information updates
* [ ] Profile claims
* [ ] Suggested corrections
* [ ] Moderator review
* [ ] Approve
* [ ] Reject

---

## UI

```text
Admin Dashboard
    ↓
Moderation
    ├── Experts
    ├── Reviews
    ├── Updates
    └── Claims
```

* [ ] Queue
* [ ] Detail view
* [ ] Approve
* [ ] Reject
* [ ] Request changes
* [ ] Archive

---

## Tests

* [ ] State transitions
* [ ] Permission checks
* [ ] Approval
* [ ] Rejection
* [ ] Public visibility
* [ ] Update workflow

---

# Milestone 5 — Public User Accounts & RBAC

Status: ⬜ Planned

Goal:

> Control who can submit, modify, claim, moderate, and administer content.

### User roles

```text
Guest
Registered User
Moderator
Admin
Super Admin
```

### Permissions

* [ ] View
* [ ] Submit
* [ ] Edit own submission
* [ ] Review
* [ ] Approve
* [ ] Reject
* [ ] Archive
* [ ] Manage users
* [ ] Manage roles
* [ ] Manage permissions

### UI

* [ ] User profile
* [ ] Account settings
* [ ] Login
* [ ] Registration
* [ ] Permission-aware UI
* [ ] Submission history

### Tests

* [ ] Role tests
* [ ] Permission tests
* [ ] Submission authorization
* [ ] Moderator authorization
* [ ] Admin authorization

---

# Milestone 6 — Audit & Activity

Status: ⬜ Planned

Goal:

> Record and expose important administrative and moderation actions.

### Audit Logs

```text
src/payload/collections/

AuditLogs.ts
```

Record:

```text
Actor
Action
Entity
Entity ID
Timestamp
Before
After
Reason
```

### Activity Timeline

* [ ] User timeline
* [ ] Expert timeline
* [ ] Review timeline
* [ ] Moderator timeline

### Dashboard

* [ ] Audit log list
* [ ] Filters
* [ ] Search
* [ ] Entity filtering
* [ ] Actor filtering
* [ ] Date filtering
* [ ] Export

### Tests

* [ ] Log creation
* [ ] Before/after state
* [ ] Permission restrictions
* [ ] Filtering
* [ ] Export

---

# Milestone 7 — SEO Platform

Status: ⬜ Planned

Goal:

> Manage SEO through Payload while generating SEO-friendly Next.js pages.

### Payload

```text
src/payload/collections/

SeoPages.ts
Redirects.ts
```

### Globals

```text
src/payload/globals/

SeoSettings.ts
```

### SEO features

* [ ] Meta title
* [ ] Meta description
* [ ] Canonical URL
* [ ] Open Graph
* [ ] Twitter cards
* [ ] Structured data
* [ ] Breadcrumbs
* [ ] Sitemap
* [ ] Robots
* [ ] Redirects
* [ ] FAQ schema

### Dynamic SEO

* [ ] Expert pages
* [ ] City pages
* [ ] Profession pages
* [ ] Community pages
* [ ] Blog pages

### Tests

* [ ] Metadata
* [ ] Canonicals
* [ ] Sitemap
* [ ] Robots
* [ ] Structured data

---

# Milestone 8 — Communications & Notifications

Status: ⬜ Planned

Goal:

> Introduce transactional communication and in-app notifications.

### Email

Potential provider:

```text
Resend
```

Alternative providers can be evaluated later.

### Emails

* [ ] Email verification
* [ ] Password reset
* [ ] Submission received
* [ ] Submission approved
* [ ] Submission rejected
* [ ] Update approved
* [ ] Update rejected
* [ ] Review approved
* [ ] Review rejected
* [ ] Moderator notification
* [ ] Admin notification

### Notification system

```text
src/services/notifications/

createNotification.ts
getNotifications.ts
markAsRead.ts
```

### UI

```text
src/app/components/notifications/

NotificationBell.tsx
NotificationList.tsx
NotificationItem.tsx
```

### Tests

* [ ] Email service
* [ ] Notification creation
* [ ] Read/unread
* [ ] Permission checks

---

# Milestone 9 — Communities

Status: ⬜ Planned

### Collections

```text
Communities.ts
Posts.ts
Comments.ts
Reports.ts
```

### Features

* [ ] Communities
* [ ] Posts
* [ ] Comments
* [ ] Replies
* [ ] Reporting
* [ ] Moderation
* [ ] User profiles
* [ ] Bookmarks
* [ ] Voting/reactions

### UI

* [ ] Community list
* [ ] Community page
* [ ] Post page
* [ ] Composer
* [ ] Comments
* [ ] Reports

### Tests

* [ ] Posts
* [ ] Comments
* [ ] Reports
* [ ] Permissions
* [ ] Moderation

---

# Milestone 10 — Blog

Status: ⬜ Planned

### Collections

```text
src/payload/collections/

BlogPosts.ts
BlogCategories.ts
BlogTags.ts
```

### Features

* [ ] Drafts
* [ ] Publishing
* [ ] Scheduling
* [ ] Categories
* [ ] Tags
* [ ] Authors
* [ ] Featured posts
* [ ] Related posts
* [ ] SEO

### UI

* [ ] Blog index
* [ ] Blog post
* [ ] Category page
* [ ] Search
* [ ] Admin editor

### Tests

* [ ] Publishing
* [ ] Scheduling
* [ ] SEO
* [ ] Rendering

---

# Milestone 11 — Search Evolution & Analytics

Status: ⬜ Planned

Start with PostgreSQL/Supabase.

### Search Phase 1

* [ ] City
* [ ] Profession
* [ ] Mode
* [ ] Keyword

### Search Phase 2

* [ ] Full-text search
* [ ] Ranking
* [ ] Weighted fields
* [ ] Typo tolerance
* [ ] Synonyms
* [ ] Autocomplete
* [ ] Suggestions

### Search Phase 3

Evaluate:

```text
Meilisearch
Typesense
OpenSearch
Elasticsearch
```

Only introduce a dedicated search engine if PostgreSQL search becomes insufficient.

### Search UX

* [ ] Autocomplete
* [ ] Recent searches
* [ ] Popular searches
* [ ] Saved searches
* [ ] Search history
* [ ] Location-based search
* [ ] Ranking improvements

### Analytics

* [ ] Search analytics
* [ ] Popular searches
* [ ] Popular cities
* [ ] Popular professions
* [ ] Expert views
* [ ] Conversion tracking

### Tests

* [ ] Search filters
* [ ] Ranking
* [ ] Search API
* [ ] Analytics events

---

# Milestone 12 — Applications & Tools

Status: ⬜ Planned

Potential features:

* [ ] ADHD assessment
* [ ] Burnout assessment
* [ ] Mood tools
* [ ] Habit tools
* [ ] Journaling
* [ ] Resources
* [ ] Downloads

Each feature should receive:

* [ ] Backend
* [ ] UI
* [ ] Permissions
* [ ] Analytics
* [ ] Tests

---

# Milestone 13 — Production Readiness

Status: ⬜ Planned

### Security

* [ ] Rate limiting
* [ ] Security headers
* [ ] Input validation
* [ ] File upload validation
* [ ] Permission audits
* [ ] Secret management

### Performance

* [ ] Caching
* [ ] Database indexes
* [ ] Query optimization
* [ ] Image optimization
* [ ] Search optimization

### Reliability

* [ ] Error tracking
* [ ] Logging
* [ ] Monitoring
* [ ] Backups
* [ ] Recovery procedures

### Deployment

* [ ] Staging environment
* [ ] Production environment
* [ ] CI/CD
* [ ] Database migration strategy
* [ ] Deployment documentation

### Tests

* [ ] Regression suite
* [ ] E2E suite
* [ ] Performance testing
* [ ] Security testing

---

# 6. Cross-Cutting Testing Strategy

Every milestone has testing.

```text
Feature
  ↓
Implementation
  ↓
Unit Tests
  ↓
Integration Tests
  ↓
E2E Tests
  ↓
Milestone Complete
```

Testing folders:

```text
tests/

├── unit/
│   ├── services/
│   ├── repositories/
│   └── utils/
│
├── integration/
│   ├── api/
│   ├── payload/
│   └── database/
│
└── e2e/
    ├── auth/
    ├── experts/
    ├── reviews/
    ├── moderation/
    ├── dashboard/
    └── public/
```

---

# 7. Cross-Cutting Systems

These aren't necessarily standalone milestones but should be introduced when their dependent functionality exists.

## File Uploads

Payload Media collection:

```text
src/payload/collections/

Media.ts
```

Potential usage:

* Expert photos
* Certificates
* Documents
* Blog images
* Community images
* User avatars

Status:

⬜ Planned

---

## Feature Flags

Feature flags allow functionality to be enabled/disabled without removing code.

Examples:

```text
communities_enabled
blogs_enabled
seo_enabled
applications_enabled
expert_claims_enabled
```

Possible location:

```text
src/payload/globals/

FeatureFlags.ts
```

Use cases:

* Gradual rollouts
* Testing unfinished features
* Temporarily disabling functionality
* Staging-only features

Status:

⬜ Planned

---

## Notifications

Covered primarily by Milestone 8.

---

## Audit

Covered primarily by Milestone 6.

---

# 8. Milestone Completion Rule

A milestone is not considered complete merely because the code exists.

Each milestone requires:

```text
Backend
+
Frontend UI
+
Permissions
+
Database/CMS
+
Tests
+
Documentation
```

where applicable.

---

# 9. Current Immediate Task

We are currently inside:

```text
Milestone 1
    ↓
Services Layer
```

Remaining service files:

```text
src/services/experts/

getFilters.ts
index.ts
```

```text
src/services/reviews/

createReview.ts
getReviews.ts
index.ts
```

```text
src/services/roles/

index.ts
```

```text
src/services/permissions/

index.ts
```

After these are complete:

```text
Services
    ↓
COMPLETE
```

Then:

```text
API Route Handlers
    ↓
Integration
    ↓
Milestone 1 Tests
    ↓
Milestone 1 COMPLETE
```

Only after that do we move into:

```text
Milestone 2
Payload CMS
```

---

# 10. Bun → Next.js Mapping

| Bun            | Next.js                       |
| -------------- | ----------------------------- |
| `routes/`      | `app/api/`                    |
| `middleware/`  | `lib/auth/` / Next middleware |
| `controllers/` | Route Handlers                |
| `services/`    | `services/`                   |
| `models/`      | `types/` + `repositories/`    |
| `db/`          | `lib/supabase/`               |
| `constants/`   | `constants/`                  |
| `utils/`       | `utils/`                      |

---

# 11. Long-Term Product Architecture

```text
                    ┌─────────────────────┐
                    │      Next.js        │
                    │                     │
                    │ Public Application  │
                    │ Admin UI            │
                    │ API                 │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
                 ▼                           ▼
          Application Services          Payload CMS
                 │                           │
                 │                    Admin / CMS
                 │                    Moderation
                 │                    Content
                 │                    SEO
                 │                    Media
                 │
                 └─────────────┬─────────────┘
                               │
                               ▼
                         Supabase /
                         PostgreSQL
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
           Users           Experts          Reviews
              │                │                │
              └────────────────┼────────────────┘
                               │
                    Communities / Blogs /
                    SEO / Analytics /
                    Notifications
```

---

# 12. Immediate Development Order

Do **not** jump to Payload yet.

Finish the current migration in this order:

```text
1. Services
   ↓
2. API Route Handlers
   ↓
3. Verify frontend ↔ Next.js API
   ↓
4. Milestone 1 Tests
   ↓
5. Milestone 1 Documentation
   ↓
6. Milestone 1 COMPLETE
   ↓
7. Payload CMS
   ↓
8. Payload Access Control
   ↓
9. Admin Dashboard
   ↓
10. Moderation Workflow
```

This keeps the migration focused and prevents Payload, dashboard, and moderation work from getting mixed into the unfinished backend migration.
