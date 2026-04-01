# Deployment 🚀

## Current (v3)

- **Platform:** GitHub Pages
- **Branch:** `prod` or `main`
- **URL:** Live site
- **Stack:** Vanilla JS + HTML

> ⚠️ Do NOT touch the deployment branch. GitHub Pages is locked to this branch to keep the live site safe.

## Upcoming (v4)

- **Platform:** Vercel
- **Branch:** `v4-prod`
- **Stack:** Next.js + Bun backend + Supabase

## Environment Variables

### Backend (`bun_backend/.env`)
```
PORT=3000
ALLOWED_ORIGIN=*
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Frontend (`client/.env.local`)
```
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Deploying v4

> To be documented once v4 is ready for production.