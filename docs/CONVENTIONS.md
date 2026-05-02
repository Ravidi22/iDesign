# Code Conventions

## TypeScript / JavaScript

- **Strict mode on.** No `any` in committed code. Use `unknown` if the type is genuinely unknown and narrow it.
- **No default exports** for components or modules. Named exports only — they refactor better.
- **Prettier + ESLint** run on commit via husky. Don't disable rules without a comment explaining why.
- **File naming:** `kebab-case.ts` for files, `PascalCase` for component files (`TableLayer.tsx`), `camelCase` for utils.
- **Imports:** External first, then internal absolute, then relative. One blank line between groups.
- **No barrel files** (`index.ts` re-exports) for >5 items. They hurt build speed.

## React

- **Function components only.** No class components.
- **Hooks at the top of the body**, never inside conditionals.
- **Lift state to the lowest common ancestor**, no further. Premature global state is the #1 React anti-pattern.
- **Memoize aggressively in canvas components** (`useMemo`, `React.memo`); the studio is performance-critical.
- **No inline functions in render** for canvas components — they break Konva's reference equality.

## Backend (NestJS)

- **One module per bounded context.** `auth`, `catalog`, `projects`, `floor-plans`, `placements`, `exports`.
- **DTOs validate at the boundary** with class-validator. Never trust input.
- **Services are thin orchestrators.** Business logic lives in domain functions in `packages/geometry` and `packages/domain`.
- **Repositories return domain types**, not Prisma types. Prisma is an implementation detail.
- **All endpoints return** `{ data, error? }` envelope. Errors carry user-displayable Hebrew + English strings.

## Python (vision worker)

- **Black + Ruff** for formatting and linting.
- **Type hints on all functions.** `mypy --strict` runs in CI.
- **Pure functions for parsing logic.** I/O isolated in service entry points.
- **No prints in production code.** Use structured logging (`structlog`).

## Testing

- **Unit tests** alongside source: `foo.ts` + `foo.test.ts`
- **Integration tests** in `__tests__/` directories
- **E2E tests** in `apps/web/e2e/` using Playwright
- **Coverage minimum:** 70% on packages/, 50% on apps/, 0% required on services (pragmatism)
- **Fixtures** live in `fixtures/` at the repo root; never inline large test data

## Git

- **Branch naming:** `<workstream>/<task-id>-<short-desc>` — `vision/V-3-pdf-parser-v01`
- **Commits:** Conventional Commits — `feat(vision):`, `fix(api):`, `chore(deps):`
- **PR description** must reference the workstream task ID (V-1, G-2, etc.)
- **Squash merge** to main; main is always green
- **No force push** to shared branches

## Security

- **Never commit secrets.** Use `.env.local` (gitignored); production secrets go in cloud KMS.
- **Workspace scoping** is the bedrock. Every query must filter by `workspaceId`.
- **Validate then act.** All user input validated against a schema before reaching business logic.
- **Signed URLs for assets.** S3 objects are never publicly readable; URLs are short-lived (5min) and scoped.

## Hebrew / RTL

- **Test in Hebrew first.** RTL is the default, LTR is the toggle.
- **No directional CSS hacks.** Use logical properties (`margin-inline-start`, `padding-inline-end`).
- **Numerals stay LTR inside RTL text.** Use `<bdi>` for table numbers, SKUs, dates.
- **Date and currency** via `Intl.DateTimeFormat('he-IL')` and `Intl.NumberFormat('he-IL', {currency: 'ILS'})`.

## Accessibility

- All interactive elements keyboard-reachable
- Focus rings visible and high-contrast
- ARIA labels on icon-only buttons
- Color is never the only signal (color + icon, color + text, etc.)
