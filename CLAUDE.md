# CLAUDE.md — Project Context for AI Coding Tools

> This file is the entry point for any AI coding agent working on this project. Read it first.

## What this project is

**EventDesign Layer** is a SaaS web application for Israeli event designers. It transforms static venue floor plans (specifically PDF exports from the iPlan platform) into interactive 2D design canvases, then generates printable setup maps and packing lists for warehouse crews.

Primary users: Hebrew-speaking event designers in Israel.
Primary language: Hebrew (RTL). Secondary: English.

## Where to start reading

Read these documents in order before writing any code:

1. `docs/01-architecture-plan.md` — System architecture, technology choices, data model
2. `docs/02-mvp-roadmap.md` — Phased delivery plan with definitions of done
3. `docs/03-agent-dispatch.md` — Workstream breakdown across four parallel tracks
4. `docs/04-floor-plan-model.md` — The master data contract every component reads/writes
5. `docs/05-product-form-spec.md` — The catalog product-add form (a hard MVP requirement)

## Project structure

This is a monorepo. Top-level layout:

```
iDesign/
├── apps/
│   ├── web/              # React frontend (Agent F's work)
│   └── api/              # Node.js + NestJS backend (Agent O's work)
├── services/
│   └── cv-worker/        # Python PDF parsing service (Agent V's work)
├── packages/
│   ├── geometry/         # Pure TS scaling/collision library (Agent G's work)
│   └── shared-types/     # Shared TypeScript types from FloorPlanModel
├── docs/                 # Architecture, roadmap, contracts
├── schemas/              # JSON Schemas (source of truth for data shapes)
└── fixtures/             # Test data: synthetic PDFs, mock catalogs
```

## The four workstreams

The project is organized into four parallel workstreams. Any task you take on belongs to exactly one of these:

| Workstream | Owns | Primary directory |
|---|---|---|
| **Vision** | PDF parsing, table detection, scale calibration | `services/cv-worker/` |
| **Geometry** | Coordinate systems, scaling, collisions, selectors | `packages/geometry/` |
| **Frontend** | 2D Studio canvas, catalog UI, drag-and-drop | `apps/web/` |
| **Operations** | Backend API, persistence, exports, packing list | `apps/api/` |

## Critical rules

1. **The FloorPlanModel schema is the single source of truth.** Never invent fields. If you need a new field, propose a schema change in `schemas/floor-plan-model.schema.json`, document it, and surface it to the user before using it elsewhere.

2. **Hebrew is the primary language.** RTL is the default layout. All user-facing strings must support both Hebrew (he) and English (en). Hebrew is the fallback when English is missing — never the other way around.

3. **Coordinate system is locked.** Meters as the canonical unit. Origin at top-left of the venue bounding box. Y-axis points down. Rotation in degrees clockwise. See `docs/04-floor-plan-model.md`.

4. **Two-track PDF parsing for MVP — vector only.** Track A (PyMuPDF vector parsing) is in scope. Track B (raster + ML detection) is post-MVP. If a PDF is detected as raster-only, fall back to manual marking — never refuse the upload.

5. **Backend revalidates everything.** The frontend calls the geometry package for snappy UX. The backend revalidates the same operations server-side using the same package. Never trust the client.

6. **No 3D in MVP.** 3D visualization is Phase 5, after MVP has 5+ paying customers. Don't build 3D primitives, GLB pipelines, or React Three Fiber until explicitly told.

## Tech stack (locked)

- **Frontend:** React 18 + TypeScript + Vite + Konva (via react-konva) + TailwindCSS
- **Backend:** Node.js + NestJS + Prisma + PostgreSQL + Redis (BullMQ)
- **Vision worker:** Python 3.11 + PyMuPDF (fitz) + FastAPI + OpenCV (helper)
- **Storage:** S3-compatible object storage (AWS S3 in production, MinIO locally)
- **Hosting:** AWS eu-central-1 (Frankfurt)
- **Auth:** JWT access tokens (15min) + refresh tokens (30 days)

## Definition of "Done" for any task

A task is done when ALL of these are true:

- [ ] Code is written and follows the conventions in `docs/CONVENTIONS.md`
- [ ] Unit tests cover the happy path and 2+ failure modes
- [ ] Integration tests pass on CI
- [ ] OpenAPI spec is updated (for backend changes)
- [ ] Documentation is updated (especially the data model docs if schemas changed)
- [ ] The change works correctly in Hebrew RTL mode (for frontend work)
- [ ] No TypeScript `any`, no console.log in production code
- [ ] PR description references the workstream task ID (V-1, G-2, F-3, O-5, etc.)

## Decision log — questions only the User can answer

When you hit any of these, stop and ask the User:

- Adding a new field to FloorPlanModel
- Changing the coordinate system or units
- Loosening any security/tenancy boundary
- Anything involving real customer PDFs or catalog data
- Any external API integration (especially iPlan, payment, email)
- Anything 3D-related

Don't guess. Don't proceed silently. Ask.

## Repository conventions

- Branch naming: `<workstream>/<task-id>-<short-desc>` — e.g. `vision/V-3-pdf-parser-v01`
- Commit messages follow Conventional Commits: `feat(vision):`, `fix(api):`, `chore(deps):`
- PRs require: passing CI, one human reviewer, and the PR template fully filled in
- Code style: Prettier + ESLint for TS, Black + Ruff for Python

## How to start

If this is your first time in the codebase:

1. Read all five docs listed above
2. Run `pnpm install` at the root
3. Run `docker compose up -d` to start Postgres, Redis, MinIO
4. Run `pnpm dev` to start all services in watch mode
5. Visit `http://localhost:5173` for the web app
6. Pick the smallest open task in your workstream and ship it

The `BACKLOG.md` file at the root has a flat list of tasks across all workstreams, prioritized.
