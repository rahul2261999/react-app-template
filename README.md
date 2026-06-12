# React App Template

Production-ready React starter built with Vite 8, Tailwind v4, shadcn/ui, Redux Toolkit, TanStack Query, and React Router. Fork this to start a new project with the full enterprise folder structure pre-wired.

---

## Quick start

```bash
nvm use           # uses Node v24 from .nvmrc
npm install
cp .env.example .env.local
npm run dev
```

---

## Tech stack

| Concern | Library |
|---------|---------|
| Framework | React 19 + Vite 8 |
| Language | TypeScript 6 |
| Styling | Tailwind CSS v4 |
| Component library | shadcn/ui (New York style) |
| State management | Redux Toolkit |
| Server state / caching | TanStack Query v5 |
| Routing | React Router v7 |
| Validation | Zod |
| HTTP client | Axios |
| Analytics | PostHog |
| Compiler | React Compiler (babel plugin) |

---

## Folder structure

```
src/
├── app/               # App-wide: router, Redux store, providers, layouts
├── features/          # Business domains (auth, users, dashboard, orders)
├── shared/            # Reusable primitives: UI, hooks, utils, types, constants
├── infrastructure/    # External adapters: API client, WebSocket, analytics, storage
├── assets/            # Static: images, icons, fonts
├── styles/            # Global CSS, CSS variables, Tailwind entry point
├── tests/             # Vitest setup, MSW mocks, fixtures
└── documentation/     # Architecture docs and conventions
```

---

## Documentation

| Document | Description |
|----------|-------------|
| [Architecture](src/documentation/architecture.md) | Layer responsibilities and key design decisions |
| [Conventions](src/documentation/conventions.md) | Naming, import, export, and component conventions |
| [Getting Started](src/documentation/getting-started.md) | Dev setup, adding features, shadcn components |

---

## Scripts

```bash
npm run dev       # Start dev server (http://localhost:5173)
npm run build     # TypeScript check + production build
npm run preview   # Preview production build locally
npm run lint      # ESLint
```

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_BASE_URL` | Yes | Backend API base URL |
| `VITE_POSTHOG_KEY` | No | PostHog project API key |
| `VITE_POSTHOG_HOST` | No | PostHog host (default: `https://us.i.posthog.com`) |

---

## Adding a feature

```bash
# 1. Create the feature slice
mkdir -p src/features/my-feature/{api,components,hooks,pages,routes,store,types,utils}

# 2. Add a shadcn component (optional)
npx shadcn@latest add card
```

See [Getting Started](src/documentation/getting-started.md) for the full workflow.

---

## React Compiler

The React Compiler is enabled via the Babel plugin. See the [React Compiler docs](https://react.dev/learn/react-compiler) for details. Note: this may affect Vite dev/build performance.
