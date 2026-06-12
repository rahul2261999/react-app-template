# Conventions

## File naming
- **Components**: `PascalCase.tsx` — `UserCard.tsx`
- **Hooks**: `camelCase.ts` prefixed with `use` — `useUsers.ts`
- **Types**: `camelCase.types.ts` — `user.types.ts`
- **Slices**: `camelCase.slice.ts` — `user.slice.ts`
- **Schemas**: `camelCase.schema.ts` — `password.schema.ts`
- **Index barrels**: `index.ts` (TS) or `index.tsx` (if it exports JSX)

## Imports
- Always use the `@/` alias — never use relative `../../` imports that cross layer boundaries
- Import from feature `index.ts` barrels when referencing a feature from outside it
- Import directly from the file when within the same feature

## Exports
- **Named exports only** — no `export default` except in rare legacy cases
- Every `index.ts` re-exports the public API of its folder

## Types
- `interface` for object shapes, `type` for unions/intersections
- Never use `any` — use `unknown` and narrow explicitly
- Suffix component prop types with `Props`: `UserCardProps`

## State
- Redux slices live at `features/<name>/store/<name>.slice.ts`
- Combine reducers only in `app/store/root-reducer.ts`
- Use `useAppSelector` and `useAppDispatch` from `app/store/index.ts` — never raw `useSelector`

## API calls
- All HTTP calls go through `infrastructure/api/client.ts`
- Feature API functions live in `features/<name>/api/`
- TanStack Query hooks wrap API functions — never call API functions directly in components

## Component structure
```
ComponentName/
├── ComponentName.tsx     ← main component
├── ComponentName.test.tsx
└── index.ts              ← re-export
```
