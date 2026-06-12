# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
nvm use                   # switch to Node v24 (required — see .nvmrc)
npm run dev               # start Vite dev server at http://localhost:5173
npm run build             # tsc type-check + production bundle
npm run lint              # ESLint
npm run test              # Vitest (watch mode)
npm run test:coverage     # Vitest with coverage report
npx vitest run src/features/users/components/UserCard/UserCard.test.tsx  # single test file
npx shadcn@latest add <name>   # add a shadcn component to src/shared/ui/
```

## Architecture

This project follows **Feature-Sliced Design**. Layers can only import downward:

```
app  →  features  →  shared  →  infrastructure
```

### `src/app/`
App-wide wiring: Redux store, React Router, all providers, and shell layouts.
- **`store/`** — `configureStore` + `root-reducer.ts` that combines feature slices. Always import `useAppSelector` / `useAppDispatch` from here, never raw hooks.
- **`providers/`** — Composed as `StoreProvider → QueryProvider → ThemeProvider`. Import the combined `<Providers>` wrapper from `providers/index.tsx`.
- **`router/`** — `index.tsx` mounts `<BrowserRouter>`; `protected-routes.tsx` guards with Redux auth token; `public-routes.tsx` for login/register.
- **`layouts/`** — `AppLayout` (nav + sidebar), `AuthLayout` (centered card), `DashboardLayout` (stats header).

### `src/features/`
Each feature is self-contained: `api/`, `components/`, `hooks/`, `pages/`, `routes/`, `store/`, `types/`, `utils/`, `index.ts`. The `index.ts` is the public boundary — only import a feature from outside via its barrel.

- Feature Redux slices live in `features/<name>/store/<name>.slice.ts` and must be registered in `app/store/root-reducer.ts`.
- TanStack Query hooks in `hooks/` wrap the API functions in `api/`. Components never call API functions directly.
- Route declarations in `features/<name>/routes/` are registered in `app/router/protected-routes.tsx` or `public-routes.tsx`.

### `src/shared/`
Framework-agnostic reusables. `shared/ui/` is the single home for all UI primitives — shadcn components land directly here (e.g. `button.tsx`, `input.tsx`). Always import from `@/shared/ui/<name>`, never from a nested `components/ui/` path.

### `src/infrastructure/`
External service adapters:
- **`api/client.ts`** — the single axios instance; all HTTP calls go through it. `interceptors.ts` injects the Bearer token and redirects to `/login` on 401.
- **`api/query-client.ts`** — singleton `QueryClient` (5 min stale time, 1 retry).
- **`analytics/posthog.ts`** — call `initAnalytics()` once at startup; use `trackEvent()` from `tracking.ts` for typed events.

## Key constraints

- **`erasableSyntaxOnly: true`** — TypeScript class fields cannot use `private`/`protected`/`public` access modifiers. Use plain field declarations instead.
- **No `baseUrl`** — path aliases use only `"paths": { "@/*": ["./src/*"] }` (TypeScript 6 dropped `baseUrl` requirement).
- **Test files excluded from `tsc -b`** — `tsconfig.app.json` excludes `*.test.tsx` and `src/tests/`. Tests run via `vitest` which has its own config in `vite.config.ts` under `test:`.
- **shadcn components land directly in `src/shared/ui/`** — `components.json` is configured to output there. No intermediate `src/components/` layer exists.
- **Named exports only** — no `export default`. Feature `index.ts` barrels export the public API.
- **Imports across layer boundaries must use `@/` alias** — never relative `../../` imports that cross feature or layer boundaries.

## Adding a feature checklist

1. `mkdir -p src/features/<name>/{api,components,hooks,pages,routes,store,types,utils}`
2. Create `store/<name>.slice.ts` → register reducer in `app/store/root-reducer.ts`
3. Create `routes/<name>.routes.tsx` → add to `app/router/protected-routes.tsx` (or public)
4. Export public API from `index.ts` with named exports

## Environment variables

All prefixed `VITE_`. Copy `.env.example` to `.env.local`.

| Variable | Purpose |
|----------|---------|
| `VITE_API_BASE_URL` | Axios base URL (defaults to `/api`) |
| `VITE_POSTHOG_KEY` | PostHog analytics key (optional) |
| `VITE_POSTHOG_HOST` | PostHog host (optional) |
