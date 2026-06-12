# Getting Started

## Prerequisites
- Node.js v24+ (use `.nvmrc`: `nvm use`)
- npm v11+

## Setup

```bash
# 1. Clone and install
git clone <repo>
cd react-app-template
nvm use
npm install

# 2. Configure environment
cp .env.example .env.local
# Edit VITE_API_BASE_URL and optional VITE_POSTHOG_KEY

# 3. Start dev server
npm run dev
```

## Adding a new feature

1. Create `src/features/<name>/` with the standard sub-folders:
   `api/`, `components/`, `hooks/`, `pages/`, `routes/`, `store/`, `types/`, `utils/`, `index.ts`

2. Add a Redux slice in `store/<name>.slice.ts` and register it in `app/store/root-reducer.ts`

3. Add route declarations and register them in `app/router/protected-routes.tsx` or `public-routes.tsx`

4. Export the feature's public API from `index.ts`

## Adding a shadcn component

```bash
npx shadcn@latest add <component-name>
# e.g. npx shadcn@latest add button
```

The component lands in `src/components/ui/`. Re-export it from the corresponding `src/shared/ui/<Name>/index.tsx`.

## Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
