# Branch Strategy 🌿

## Naming Convention

```
v4-[instance]-[feature/activity]
```

| Instance | Purpose |
|----------|---------|
| `prod` | Production environment |
| `uat` | User acceptance testing |
| `dev` | Development environment |

## Branches

| Branch | Description | Base |
|--------|-------------|------|
| `v4-prod` | Live site, always stable | — |
| `v4-uat` | Pre-production testing | `v4-prod` |
| `v4-dev` | Active development | `v4-uat` |
| `v4-dev-migration` | Vanilla JS → Next.js migration | `v4-dev` |
| `v4-dev-feat/*` | New features | `v4-dev` |
| `v4-dev-fix/*` | Bug fixes | `v4-dev` |
| `v4-uat-fix/*` | Hotfixes on UAT | `v4-uat` |
| `v4-prod-fix/*` | Hotfixes on production | `v4-prod` |

## PR Flow

```
v4-dev-feat/* or v4-dev-fix/*
        ↓ PR
      v4-dev
        ↓ PR (when stable)
      v4-uat
        ↓ PR (after testing passes)
      v4-prod 🚀
```

## Rules

- **Never push directly** to `v4-dev`, `v4-uat`, or `v4-prod`
- All changes come in via **Pull Requests**
- PRs require at least **1 review** before merging
- Delete feature branches after merging
- Keep commit messages clear: `feat:`, `fix:`, `docs:`, `chore:`