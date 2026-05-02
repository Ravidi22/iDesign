# 03 — Workstream Dispatch

> Four parallel workstreams. Every task has clear inputs (what's needed) and outputs (what's delivered).

## The four workstreams

| Code | Workstream | Owns | Directory |
|---|---|---|---|
| V | Vision | PDF parsing, table detection, scale calibration | `services/cv-worker/` |
| G | Geometry | Coordinate systems, scaling, collisions, selectors | `packages/geometry/` |
| F | Frontend | 2D Studio, catalog UI, drag-and-drop | `apps/web/` |
| O | Operations | Backend API, persistence, exports, packing list | `apps/api/` |

## Sprint 0 tasks

### V — Vision

| Task | Description | Inputs | Outputs |
|---|---|---|---|
| V-1 | Synthetic PDF corpus | None | ~20 generated iPlan-style PDFs in `fixtures/pdfs/synthetic/` |
| V-2 | FloorPlanModel JSON Schema (joint) | G's coordinate spec; O's persistence constraints; F's render needs | `schemas/floor-plan-model.schema.json` signed off by all four agents |
| V-3 | Vector PDF parser v0.1 | V-2 schema; PyMuPDF in worker container | Python service consuming PDF from queue, emitting FloorPlanModel JSON |
| V-4 | Confidence scoring | Threshold rules from CPO | Confidence score on every detection; flagging logic documented |

### G — Geometry

| Task | Description | Inputs | Outputs |
|---|---|---|---|
| G-1 | Coordinate system spec | None — G drives this | `docs/coordinate-system.md`; signed off by all |
| G-2 | Scaling Engine library | V's calibration field; O's product dimensions | `packages/geometry` exporting `worldToCanvas`, `canvasToWorld`, `productSizeOnCanvas` |
| G-3 | Collision and density rules | CPO threshold (65% density warning) | `validatePlacement()` pure function returning `{ok\|warning\|invalid, reason}` |
| G-4 | Selector engine | MVP grammar from CPO | Resolver consuming `{type, minDiameterM, zone?}`, returning matching table IDs |

### F — Frontend

| Task | Description | Inputs | Outputs |
|---|---|---|---|
| F-1 | Project scaffolding | Stack confirmation; O's auth API | Running React app with auth, project list, empty studio shell, Storybook |
| F-2 | Canvas v0 | V's schema; O's project endpoint; G's library | Canvas displays tables read from API; pan/zoom at 60fps with 500 tables |
| F-3 | Catalog CRUD with form | O's product API; CPO product schema | Designers can add/edit/delete products in <60s; CSV import works |
| F-4 | Drag-and-drop placement | G's validation functions; O's placement endpoint | Drag from catalog → drop on table; placements persist; undo/redo |

### O — Operations

| Task | Description | Inputs | Outputs |
|---|---|---|---|
| O-1 | Infrastructure & CI/CD | Region (eu-central-1); V's container reqs | Staging auto-deploys from main; Postgres + Redis + S3 + workers operational |
| O-2 | Auth & workspaces | MVP scope (single designer per workspace) | Signup / login / refresh / logout endpoints with JWT |
| O-3 | DB schema & Prisma setup | V's FloorPlanModel schema; product schema | Postgres schema + Prisma migrations; row-level workspace scoping |
| O-4 | Job queue (BullMQ) | V's parser job spec | Queue V's worker consumes from; status visible via API |
| O-5 | Packing list aggregation | V's placement structure; G's selector engine | `GET /projects/:id/packing-list` aggregating by SKU |
| O-6 | Setup map PDF | F's print-route; CPO layout spec | Downloadable PDF (deferred to Sprint 2) |
| O-7 | Mock catalog seeder | None | 50 deterministic mock products for any new workspace |

## Inter-agent contracts

```
V ──[FloorPlanModel JSON]──▶ O (persistence) ──▶ F (render) ──▶ G (calculations)
F ──[Placement]──▶ O ──[validates with]──▶ G
F ──[Bulk Apply request]──▶ O ──[uses]──▶ G's selector engine
F ──[Export request]──▶ O ──[generates]──▶ PDF/CSV ──[delivered to]──▶ Designer
```

## Day 5 schema gate

Before any agent proceeds past Sprint 0 Day 5:

- [ ] FloorPlanModel JSON Schema signed off by V, G, F, O
- [ ] Coordinate system spec published
- [ ] Sample valid documents committed as test fixtures
- [ ] Synthetic PDF corpus generated
- [ ] Mock catalog seeder running in staging

## Escalation rules

- Conflicts in product logic → escalate to CPO
- Missing facts about real-world or business constraints → escalate to User
- Technical decisions within a workstream → workstream owner decides, logs as ADR
