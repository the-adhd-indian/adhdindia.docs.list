# Directory Tree 📁

## Root

```
adhdindia.docs.list/
├── bun_backend/        # Bun.js REST API
├── client/             # Next.js frontend
├── docs/               # Project documentation
├── assets/             # Static assets (v3)
├── js/                 # Vanilla JS (v3, to be migrated)
├── adhd-fun/           # ADHD fun section (v3)
├── notes/              # Notes
├── testing/            # Testing files
├── vector-reference/   # Vector references
├── .env                # Environment variables (never commit)
├── .gitignore
└── README.md
```

## bun_backend/

```
bun_backend/
├── src/
│   ├── index.ts          # Entry point
│   ├── server.ts         # Bun server + CORS
│   ├── routes/
│   │   └── index.ts      # Route registry
│   ├── controllers/
│   │   └── health.ts     # Health check controller
│   └── middleware/
│       └── cors.ts       # CORS middleware
├── .env.example
├── package.json
└── tsconfig.json
```

## client/

```
client/
├── src/
│   └── app/
│       ├── layout.tsx    # Root layout
│       ├── page.tsx      # Home page
│       └── globals.css   # Global styles
├── public/               # Static files
├── .env.local            # Frontend env variables
├── next.config.ts
├── package.json
└── tsconfig.json
```

## docs/

```
docs/
├── architecture.md       # System design and tech stack
├── branch-strategy.md    # Git workflow and branch naming
├── deployment.md         # Deployment guide
├── ui-ux.md              # Design guidelines
└── directory-tree.md     # This file
```