# 02 — MVP Roadmap

> Five phases over ~24 weeks. Each phase ends with a working product real designers use.

## Phasing philosophy

- Phase 0 — Discovery & Foundations (Weeks 1–3)
- Phase 1 — The Manual Studio (Weeks 4–8)
- Phase 2 — PDF Intelligence (Weeks 9–14)
- Phase 3 — Bulk Actions & Scaling Engine (Weeks 15–18)
- Phase 4 — Operations Output (Weeks 19–24)
- Phase 5 — Post-MVP: 3D Visualization (deferred)

## Phase 0 — Discovery & Foundations

**Goal:** Lock the contract before writing production code.

**Exit criteria:**
- PRD signed off
- ≥3 design partners committed
- Tech stack ADRs published
- PDF parsing spike confirms ≥70% accuracy on vector PDFs

## Phase 1 — The Manual Studio

**Goal:** Ship a usable product without any AI. Designers manually mark tables on a flat PDF image.

**Exit criteria:**
- 3 design partners have used Phase 1 on a real event
- Median time from project create → finished design: under 90 minutes
- Crash-free session rate ≥98%
- Designer NPS ≥30

## Phase 2 — PDF Intelligence

**Goal:** The PDF stops being a picture. Tables are auto-recognized.

**Exit criteria:**
- Auto-detection ≥85% precision and ≥80% recall on real customer uploads
- Median upload-to-ready: under 90 seconds
- Zero data loss for any Phase 1 project after migration

## Phase 3 — Bulk Actions & Scaling Engine

**Goal:** Designing 300 tables takes 5 minutes, not 5 hours.

**Exit criteria:**
- Designing a 300-table wedding takes under 30 minutes
- Bulk apply used in ≥80% of design sessions
- Zero scaling-bug reports across 5 events

## Phase 4 — Operations Output

**Goal:** The PDF the warehouse trusts. The packing list the truck loads from.

**Exit criteria:**
- 3 real events executed end-to-end using platform outputs
- Setup-day error rate reduced ≥50% vs prior workflow (self-reported)
- ≥3 paying customers signed
- Public launch readiness review passed

## Top 3 risks

1. **PDF intelligence underperforms in the real world** — Mitigate with Phase 1 manual-marking permanent fallback; build the Detection Audit Log before parser ships.
2. **Cold-start: designers won't digitize their catalog** — Mitigate with concierge onboarding for the first 25 partners; provide a 100-item starter catalog; add bulk CSV import.
3. **Operational trust failure on setup day** — Mitigate with mandatory shadowed events for the first 5 setups; output validation suite in CI; conservative output design that always shows the original iPlan PDF as fallback.

## Success metrics

- ≥5 paying customers by end of MVP
- ≥10 real events designed end-to-end
- Median time-to-first-design: <90 minutes
- Auto-detection precision: ≥85%
- Designer NPS: ≥40
