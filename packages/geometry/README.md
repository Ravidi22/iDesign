# @idesign/geometry — Scaling, Collisions, Selectors (Geometry Workstream)

> Owned by Agent G. Pure TypeScript library shared by frontend AND backend.

## Why this is shared

The frontend uses these functions for snappy UX (drag preview, instant validation feedback). The backend uses the SAME functions to revalidate operations server-side. If validation passes on the client and fails on the server, that's a bug in this package — not a difference between two implementations.

## Sprint 0 tasks

- [ ] **G-1** Coordinate system specification
- [ ] **G-2** Scaling Engine library
- [ ] **G-3** Collision and density rules
- [ ] **G-4** Selector engine for Bulk Apply

## Public API (target)

```typescript
import {
  worldToCanvas,
  canvasToWorld,
  productSizeOnCanvas,
  validatePlacement,
  resolveSelector,
} from '@idesign/geometry';

worldToCanvas({ xM: 4.2, yM: 6.5 }, calibration)
// -> { xPx: 198.24, yPx: 306.8 }

productSizeOnCanvas(product, calibration)
// -> { widthPx: 14.16, depthPx: 14.16, heightPx: 23.6 }

validatePlacement(table, product, existingPlacements)
// -> { ok: true } | { ok: false, reason: 'item_too_large_for_table' } | { ok: 'warning', reason: 'density_high', densityRatio: 0.72 }

resolveSelector({ type: 'round', minDiameterM: 1.7 }, floorPlanModel)
// -> ['t_001abc', 't_002def', ...]
```

## Coordinate system (locked)

- Unit: meters
- Origin: top-left of venue bounding box
- Y-axis points DOWN
- Rotation: degrees clockwise, range [0, 360)

See `docs/04-floor-plan-model.md` for full reference.

## Constraints

- **Pure functions only.** No side effects, no I/O, no random.
- **Deterministic.** Same input, same output, every time.
- **No external dependencies** beyond `@idesign/shared-types`. Keep it portable.
- **<5ms per call** for `validatePlacement` and `productSizeOnCanvas`.
- **<50ms** for `resolveSelector` over 500 tables.

## Testing

100% statement coverage required. This package gets used in dozens of places — bugs here cause platform-wide weirdness.

```bash
pnpm test
pnpm test:coverage
```

## See also

- `docs/04-floor-plan-model.md` — the data we operate on
- `docs/03-agent-dispatch.md` — who consumes this package
