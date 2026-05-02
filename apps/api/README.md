# @idesign/api — Backend (Operations Workstream)

> Owned by Agent O. The NestJS API, persistence, async jobs, and exports.

## Stack

- Node.js 20 + TypeScript
- NestJS — application framework
- Prisma — ORM and migrations
- PostgreSQL 16 — primary datastore
- Redis 7 — cache and BullMQ queue
- BullMQ — async job processing
- Puppeteer — PDF rendering for setup maps

## Sprint 0 tasks

- [ ] **O-1** Infrastructure & CI/CD
- [ ] **O-2** Auth, workspace, user management
- [ ] **O-3** DB schema and Prisma setup
- [ ] **O-4** Async job queue with BullMQ
- [ ] **O-5** Output worker — packing list aggregation
- [ ] **O-7** Mock catalog seeder

## Getting started

```bash
pnpm install
docker compose up -d                      # from repo root
pnpm db:migrate
pnpm db:seed
pnpm dev
```

API boots at `http://localhost:3000`. OpenAPI explorer at `http://localhost:3000/docs`.

## Directory structure (target)

```
src/
├── modules/
│   ├── auth/               # Auth, JWT, refresh tokens
│   ├── workspaces/         # Workspace and user management
│   ├── catalog/            # Products
│   ├── projects/           # Projects and floor plans
│   ├── placements/         # Placement CRUD and bulk operations
│   ├── exports/            # Setup map and packing list generation
│   └── jobs/               # BullMQ queue management
├── common/                 # Guards, interceptors, pipes, filters
├── config/                 # Environment config schema
└── main.ts
```

## Database schema (target)

See `prisma/schema.prisma` once O-3 is complete. Top-level tables:

- `users`
- `workspaces`
- `products` (catalog)
- `projects`
- `floor_plans` (JSONB column for FloorPlanModel)
- `placements`
- `renders` (export artifacts)
- `audit_log`

## Workspace scoping

Every query MUST filter by `workspaceId`. This is enforced via:

1. A Prisma extension that injects `workspaceId` from the JWT context
2. Integration tests that attempt cross-tenant access and expect 403
3. Code review checklist: "does this query include workspace scoping?"

## See also

- `docs/01-architecture-plan.md`
- `docs/03-agent-dispatch.md`
- `docs/CONVENTIONS.md`
