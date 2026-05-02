# cv-worker — PDF Vision Worker (Vision Workstream)

> Owned by Agent V. Parses iPlan PDFs into FloorPlanModel JSON.

## Stack

- Python 3.11
- PyMuPDF (`fitz`) — vector geometry extraction
- FastAPI — internal HTTP API
- Pydantic — schema validation
- structlog — structured logging
- pytest — testing

## Sprint 0 tasks

- [ ] **V-1** Synthetic PDF corpus generator (~20 plans)
- [ ] **V-2** FloorPlanModel JSON Schema (joint authoring)
- [ ] **V-3** Vector PDF parser v0.1
- [ ] **V-4** Confidence scoring + flagging logic
- [ ] **V-5** Stage B: validate against real iPlan samples *(blocked)*

## Getting started

```bash
cd services/cv-worker
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
pytest
uvicorn src.main:app --reload --port 8000
```

## Directory structure (target)

```
src/
├── parser/              # PDF parsing logic (pure functions)
│   ├── vector.py        # Track A — vector PDF parsing
│   ├── shapes.py        # Shape clustering and classification
│   ├── scale.py         # Scale calibration strategies
│   └── confidence.py    # Confidence scoring
├── schema/              # Pydantic models matching FloorPlanModel
├── service/             # FastAPI endpoints + queue worker
├── synthetic/           # Synthetic PDF generator (V-1)
└── main.py              # Service entry point
```

## Two-track parsing

This MVP supports Track A only (vector PDFs). Track B (raster + ML) is post-MVP.

When a PDF is detected as raster-only, the worker MUST:
1. Return a partial FloorPlanModel with empty `tables[]` and `calibration.source = "default_fallback"`
2. Set a `parseStatus: "manual_marking_required"` flag
3. Let the frontend fall back to the manual marking flow (Phase 1 path)

Never refuse a PDF outright.

## Performance targets

- Vector PDF parse: P50 8s, P95 20s, P99 40s
- Memory: <500MB per job
- CPU: 1 core per concurrent job

## Testing

The synthetic PDF corpus (`fixtures/pdfs/synthetic/`) is the primary test set during Sprint 0. Real samples will be added to `fixtures/pdfs/real/` (gitignored — not committed to repo).

Run accuracy benchmarks:
```bash
pytest tests/test_accuracy.py -v
```

## See also

- `docs/04-floor-plan-model.md` — the schema we produce
- `docs/03-agent-dispatch.md` — workstream dependencies
