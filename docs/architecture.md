# Architecture 🏗️

## Overview

ADHD India is a web platform to help users find ADHD-friendly therapists and psychiatrists across India.

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | Next.js 15, TypeScript | App Router, src/ directory |
| Backend | Bun.js, TypeScript | REST API |
| Database | Supabase (PostgreSQL) | Hosted |
| Deployment (v3) | GitHub Pages | Vanilla JS, current live site |
| Deployment (v4) | Vercel | Next.js, in progress |

## System Design

```
Client (Next.js)
      ↓ HTTP requests
Bun Backend (REST API)
      ↓ queries
Supabase (PostgreSQL)
```

## v4 Migration Plan

- v3: Vanilla JS + HTML, hosted on GitHub Pages
- v4: Next.js frontend + Bun backend + Supabase, hosted on Vercel
- Migration happens on `v4-dev-migration` branch
- Live site stays untouched on `prod` until v4 is fully ready