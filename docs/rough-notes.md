## Old Architecture

### Current Flow
                 USER
                     │
                     ▼
            Browser (React)
                     │
                     ▼
        Next.js Frontend (client-v4)
                     │
                     │ HTTP (fetch)
                     ▼
            Bun + Elysia Backend
──────────────────────────────────────────────

          Routes
               │
               ▼
         Middleware
(Auth, JWT, Permissions)

               │
               ▼
          Controllers
(auth, experts, users...)

               │
               ▼
            Services
(RBAC, Search, Business Logic)

               │
               ▼
          Supabase Client

               │
               ▼
         PostgreSQL Database
──────────────────────────────────────────────

### Current Architecture

bun_backend/

routes/
        ↓
Defines endpoints

middleware/
        ↓
JWT
Permission checks
Auth

controllers/
        ↓
Receives request
Calls services
Returns JSON

services/
        ↓
Business logic

db/
        ↓
Supabase

models/
        ↓
Types

constants/
        ↓
Roles
Permissions

utils/
        ↓
Errors
Helpers




## New Architecture

### Flow

       USER
                   │
                   ▼
               Browser
                   │
                   ▼
             Next.js Server
─────────────────────────────────────────────

        Server Components
               │

        Server Actions
               │

        Route Handlers
               │
               ▼

        Business Services

               │
               ▼

         Repositories

        ┌─────────────┐
        │             │
        ▼             ▼

 Payload Local API   Supabase

        │             │
        └──────┬──────┘

               ▼

         PostgreSQL


### New Architecture
Route Handler

↓

Business Service

↓

Repository

↓

Database


| Current Responsibility | Current Layer                     | New Layer                              |
| ---------------------- | --------------------------------- | -------------------------------------- |
| HTTP endpoint          | `routes/` + `controllers/`        | `app/api/**/route.ts` or Server Action |
| Authentication helpers | `middleware/`                     | `lib/auth/`                            |
| Permission checks      | `middleware/` + `rbac.service.ts` | `services/rbac/` + `lib/auth/`         |
| Business rules         | `services/`                       | `services/` (unchanged)                |
| Database queries       | Mixed into services               | `repositories/`                        |
| Supabase client        | `db/supabase.ts`                  | `lib/supabase/`                        |
| Models/types           | `models/`                         | `types/` (and optionally `schemas/`)   |
| Admin CRUD             | Custom APIs                       | Payload Collections                    |
| Content editing        | Not present                       | Payload Admin                          |
| Page rendering         | Browser after `fetch()`           | Server Components (SSR)                |


