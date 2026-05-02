# BACKLOG.md

> Flat, prioritized task list across all workstreams. Pick the highest-priority open task in your workstream.

## Sprint 0 — Foundations (Weeks 1–3)

### Critical path (Day 5 schema gate depends on these)

- [ ] **V-2** Author FloorPlanModel JSON Schema *(Vision, blocks everyone)*
- [ ] **G-1** Coordinate system specification *(Geometry, blocks Vision and Frontend)*
- [ ] **O-1** Provision infrastructure (Postgres, Redis, S3, CI/CD) *(Operations, blocks Backend work)*

### Vision (V)

- [ ] **V-1** Synthetic PDF corpus generator (~20 plans)
- [ ] **V-2** FloorPlanModel JSON Schema (jointly authored — see critical path)
- [ ] **V-3** Vector PDF parser v0.1 with PyMuPDF
- [ ] **V-4** Confidence scoring + flagging logic
- [ ] **V-5** Stage B: validate against real iPlan samples *(blocked: waiting for User upload)*

### Geometry (G)

- [ ] **G-1** Coordinate system specification (see critical path)
- [ ] **G-2** Scaling Engine library (`worldToCanvas`, `canvasToWorld`, `productSizeOnCanvas`)
- [ ] **G-3** Collision and density rules (`validatePlacement`)
- [ ] **G-4** Selector engine for Bulk Apply

### Frontend (F)

- [ ] **F-1** Project scaffolding (Vite + React + Konva + Storybook)
- [ ] **F-2** Canvas v0 — render FloorPlanModel from API
- [ ] **F-3** Catalog CRUD with full product-add form *(elevated priority — User explicit ask)*
- [ ] **F-4** Drag-and-drop placement
- [ ] **F-5** Manual table marking fallback (Phase 1 path)

### Operations (O)

- [ ] **O-1** Infrastructure and CI/CD (see critical path)
- [ ] **O-2** Auth, workspace, user management
- [ ] **O-3** Database schema and Prisma setup
- [ ] **O-4** Async job queue with BullMQ
- [ ] **O-5** Output worker — packing list aggregation
- [ ] **O-6** Setup map PDF generation *(deferred to Sprint 2)*
- [ ] **O-7** Mock catalog seeder (50 deterministic products)

## Standing user blockers

- 📥 Real iPlan PDF samples (unblocks V-5)
- 📥 Real catalog CSV (replaces O-7 seed data)

## Post-MVP (do not start)

- Phase 5 — 3D visualization (R3F, GLB pipeline, client viewer)
- Real-time multi-user collaboration
- Mobile crew app
- Custom GLB upload tier
- AR / WebXR
- Catalog marketplace
