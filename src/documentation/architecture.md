# Architecture

This project follows **Feature-Sliced Design (FSD)** — a methodology for scaling frontend applications.

## Layers (top to bottom, each layer can only import from layers below it)

| Layer | Path | Purpose |
|-------|------|---------|
| `app` | `src/app/` | App-wide setup: router, Redux store, providers, layouts |
| `features` | `src/features/` | Business domain slices (auth, users, dashboard, orders) |
| `shared` | `src/shared/` | Reusable UI primitives, hooks, utils, types, constants |
| `infrastructure` | `src/infrastructure/` | External service adapters: HTTP, WebSocket, analytics, storage |

## Key decisions

**Why Redux Toolkit + TanStack Query together?**
RTK manages _client-side_ state (auth session, UI selections). TanStack Query manages _server state_ (data fetched from the API, caching, invalidation). They solve different problems.

**Why feature-level `store/` slices instead of one global store?**
Each feature owns its state. The root reducer in `app/store/root-reducer.ts` composes them. Adding or removing a feature does not require touching global files.

**Why `shared/ui/` wraps shadcn instead of using shadcn directly?**
Creates a stable import path (`@/shared/ui/Button`) that won't change if the underlying library changes. Business logic stays out of UI primitives.

**Why `infrastructure/` is separate from `shared/`?**
Infrastructure adapters (axios client, PostHog, WebSocket) are integration concerns. They can be swapped without touching feature code.
