# 01 — Architecture Plan

> Condensed reference. The full plan with rationale lives in `Architecture_Plan.docx` at the project root (delivered separately).

## System overview

EventDesign Layer is composed of seven cooperating subsystems organized in three planes:

- **Presentation:** What the designer and client see — 2D Studio, Catalog UI
- **Application:** API, business logic, async workers
- **Data:** Floor plan model, catalog database, asset storage, rendered outputs

## High-level diagram

```
┌──────────────────────┐
│   Designer (Web)     │
│  React + Konva (2D)  │
└──────────┬───────────┘
           │ HTTPS
           ▼
┌─────────────────────┐
│   API Gateway       │   (Auth, Rate Limit, Routing)
│   Node.js / NestJS  │
└─────────┬───────────┘
          │
   ┌──────┴──────┬──────────┬───────────────┐
   ▼             ▼          ▼               ▼
┌────────┐  ┌────────┐  ┌────────┐   ┌────────────┐
│ Auth   │  │Catalog │  │Project │   │ Job Queue  │
│Service │  │Service │  │Service │   │ Redis+Bull │
└────┬───┘  └────┬───┘  └────┬───┘   └─────┬──────┘
     │           │           │              │
     │           │           │              ▼
     │           │           │     ┌────────────────┐
     │           │           │     │ Python Workers │
     │           │           │     │ - PDF Parser   │
     │           │           │     │ - PDF Output   │
     │           │           │     └────────┬───────┘
     ▼           ▼           ▼              ▼
┌────────────────────────────────────────────────┐
│       PostgreSQL  +  S3 Object Storage         │
└────────────────────────────────────────────────┘
```

## Tech stack

| Concern | Choice | Why |
|---|---|---|
| Frontend framework | React 18 + TypeScript | Mature ecosystem, RTL support, R3F-ready for Phase 5 |
| 2D canvas | Konva.js (react-konva) | Best-in-class for 2D drag/drop with 1000+ shapes |
| Backend framework | NestJS | Opinionated structure, fits the multi-service shape |
| Database | PostgreSQL 16 | JSONB for FloorPlanModel + relational for catalog/projects |
| ORM | Prisma | Type-safe, with row-level workspace scoping helpers |
| Job queue | BullMQ on Redis | Battle-tested, observable, fits parser job latency |
| Vision worker | Python 3.11 + PyMuPDF | Best PDF library for vector geometry extraction |
| Object storage | S3 (MinIO locally) | Industry standard, cheap, signed URLs for sharing |
| Hosting | AWS eu-central-1 | GDPR-aligned for Israeli privacy compliance |

## Data plane

- **Hot data** (catalog thumbnails, recent projects): S3 Standard, CDN-cached
- **Warm data** (older project exports): S3 Infrequent Access after 60 days
- **Cold data** (PDFs >1 year old): S3 Glacier, restore on demand

## Why FloorPlanModel is JSONB, not normalized

- The model is always read and written as a unit by the 2D Studio
- Versioning a tree is straightforward — one row per version
- Schema can evolve without migrations during early iteration on the parser
- Placements get their own table because they're queried independently for packing-list aggregation

## Multi-tenancy

Every row in every table carries a `workspace_id`. All queries are wrapped in middleware that enforces workspace scoping based on the JWT. Enforced at the Prisma layer and verified by integration tests on every PR.

## Performance targets (P95)

| Operation | Target |
|---|---|
| Open existing project (cold) | 2.5s |
| Place a single décor item | 60ms |
| Bulk apply (300 tables) | 500ms |
| PDF parse (vector) | 20s |
| Setup map PDF export (50 pages) | 25s |

## Out of MVP scope

- 3D visualization (Phase 5)
- Real-time multi-user collaboration
- Mobile crew app
- Custom GLB upload tier
- AR / WebXR
- Catalog marketplace
- Raster (scanned) PDF parsing
