# @idesign/web — 2D Studio (Frontend Workstream)

> Owned by Agent F. The React app the designer uses.

## Stack

- React 18 + TypeScript
- Vite (dev server + bundler)
- Konva.js (via react-konva) — 2D canvas
- TailwindCSS — styling
- Zustand — local state
- TanStack Query — server state
- React Hook Form — forms
- Storybook — component development

## Sprint 0 tasks

- [ ] **F-1** Project scaffolding (Vite + React + Konva + Storybook)
- [ ] **F-2** Canvas v0 — render FloorPlanModel from API
- [ ] **F-3** Catalog CRUD with full product-add form *(elevated priority — see `docs/05-product-form-spec.md`)*
- [ ] **F-4** Drag-and-drop placement
- [ ] **F-5** Manual table marking fallback (Phase 1 path)

## Getting started

```bash
pnpm install
pnpm dev
```

App boots at `http://localhost:5173`.

## Directory structure (target)

```
src/
├── app/              # Routes, layout, top-level providers
├── features/         # Feature folders (catalog, project, studio, auth)
├── components/       # Shared design-system components (with Storybook stories)
├── lib/              # Utilities (api client, i18n, etc.)
├── styles/           # Tailwind config, global CSS
└── main.tsx          # Entry point
```

## Hebrew/RTL guidelines

- RTL is the default
- Use logical CSS properties (`margin-inline-start`, not `margin-left`)
- Wrap LTR content (table numbers, SKUs) in `<bdi>` to prevent reordering
- Test every screen in Hebrew before opening a PR

## Performance budgets

- Pan/zoom at 60fps with 2,000 placements
- Canvas first paint <500ms after data arrives
- No layout shift on data load

## See also

- `docs/01-architecture-plan.md` — overall system
- `docs/04-floor-plan-model.md` — the data we render
- `docs/05-product-form-spec.md` — the form spec (elevated priority)
- `docs/CONVENTIONS.md` — code conventions
