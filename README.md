# ADHD India Docs List 🧠

> A webpage to filter and find ADHD-friendly therapists and psychiatrists in India.

---

## 📁 Project Structure

```
adhdindia.docs.list/
├── bun_backend/        # Bun.js REST API backend
├── client/             # Next.js frontend (v4)
├── docs/               # Project documentation
│   ├── architecture.md
│   ├── branch-strategy.md
│   ├── deployment.md
│   ├── ui-ux.md
│   └── directory-tree.md
└── README.md
```

---

## 🚀 Getting Started

### Backend (Bun)

```bash
cd bun_backend
cp .env.example .env
bun install
bun dev
```

Server runs at `http://localhost:3000`
Health check: `http://localhost:3000/health`

### Frontend (Next.js)

```bash
cd client
bun install
bun dev
```

Client runs at `http://localhost:3001`

---

## 🌿 Branch Strategy

| Branch | Purpose |
|--------|---------|
| `v4-prod` | Live production |
| `v4-uat` | Staging & testing |
| `v4-dev` | Main development branch |
| `v4-dev-migration` | Migrating vanilla JS → Next.js |
| `v4-dev-feat/*` | New features (branch off `v4-dev`) |
| `v4-dev-fix/*` | Bug fixes (branch off `v4-dev`) |

### PR Flow
```
v4-dev-feat/* or v4-dev-fix/*
        ↓ PR
      v4-dev
        ↓ PR (when stable)
      v4-uat
        ↓ PR (after testing)
      v4-prod 🚀
```

> See [docs/branch-strategy.md](./docs/branch-strategy.md) for full details.

---

## 🤝 Contributing

1. Branch off `v4-dev`:
```bash
git checkout v4-dev
git pull origin v4-dev
git checkout -b v4-dev-feat/your-feature
```

2. Make your changes and commit:
```bash
git add .
git commit -m "feat: your feature description"
git push origin v4-dev-feat/your-feature
```

3. Open a PR targeting `v4-dev` on GitHub.

> External contributors: Fork the repo, then follow the same steps above.

---

## 📖 Docs

| Document | Description |
|----------|-------------|
| [Architecture](./docs/architecture.md) | System design and tech stack |
| [Branch Strategy](./docs/branch-strategy.md) | Git workflow and branch naming |
| [Deployment](./docs/deployment.md) | How to deploy to production |
| [UI/UX](./docs/ui-ux.md) | Design guidelines |
| [Directory Tree](./docs/directory-tree.md) | Full project structure |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript |
| Backend | Bun.js, TypeScript |
| Database | Supabase (PostgreSQL) |
| Deployment | GitHub Pages (v3), Vercel (v4) |