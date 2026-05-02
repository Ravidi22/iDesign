# Coordinate System Specification

> Formal reference for the iDesign world coordinate system. All four workstreams (V, G, F, O)
> must read and sign off on this document before proceeding past Sprint 0 Day 5.

## Status

- [ ] Vision (V) sign-off
- [ ] Geometry (G) sign-off
- [ ] Frontend (F) sign-off
- [ ] Operations (O) sign-off

## Summary

| Property | Value |
|----------|-------|
| World unit | **meters** |
| Origin | **top-left corner** of the venue bounding box |
| Y-axis direction | **down** (positive Y = further down the canvas) |
| Rotation unit | **degrees** |
| Rotation direction | **clockwise** |
| Rotation range | **[0, 360)** — 0 is inclusive, 360 is exclusive |
| Position semantics | `xM`, `yM` is the **center** of the element's bounding box |

## Why these choices

### Meters, not pixels

`pixelsPerMeter` lives inside `calibration`. All world coordinates are stored in meters so the
same FloorPlanModel renders correctly at any zoom level. Pixels are computed at render time.

Never store pixel values in the model. If you catch yourself writing `xPx` in a FloorPlanModel
field, stop and use meters.

### Y-axis points down

Konva, the HTML Canvas API, and most 2D drawing libraries use Y-down. Storing world coordinates
in Y-down avoids a coordinate flip on every render, every event handler, and every export.

This means: a table at `yM: 5` is 5 meters **below** the top edge of the venue.

### Top-left origin

Matches PDF coordinate convention and how iPlan exports table positions. The origin is the
top-left corner of the **venue bounding box** — not the PDF page origin, which can have margins.

### Clockwise rotation

Clockwise matches the CSS `transform: rotate()` convention and is what designers expect when
they say "rotate 90 degrees."

`rotationDeg: 0` is the unrotated position. A value of `90` means 90° clockwise.

### Center-point positioning

`position.xM` and `position.yM` are the center of the element's bounding box. Rotation is
applied around this center point. This simplifies collision detection and placement logic.

## Confidence thresholds

These thresholds are defined here so every workstream reads the same values.

### Calibration confidence

| Threshold | Meaning |
|-----------|---------|
| `1.0` | User manually calibrated — highest trust |
| `≥ 0.95` | Read from PDF title block scale notation |
| `0.75 – 0.94` | Derived from dimension annotations |
| `< 0.75` | Default fallback — UI **must** prompt user to calibrate |

### Detection confidence (Frontend rendering rules)

| Confidence | `userConfirmed` | UI treatment |
|------------|-----------------|--------------|
| `≥ 0.90` | `false` | Solid outline, auto-accepted, no affordance needed |
| `0.70 – 0.89` | `false` | Yellow halo + "click to confirm" affordance |
| `< 0.70` | `false` | Hidden by default; visible only in "review" panel |
| any | `true` | Solid outline — designer has confirmed |

## Runtime constants

Import from `@idesign/geometry` — do not re-state these values inline:

```typescript
import {
  WORLD_UNIT,
  Y_AXIS_DIRECTION,
  COORD_ORIGIN,
  ROTATION,
  SCHEMA_VERSION,
  CALIBRATION_CONFIDENCE,
  DETECTION_CONFIDENCE,
} from '@idesign/geometry';
```

See `packages/geometry/src/coordinate-system.ts` for the canonical values.

## What is NOT in scope

- Pixel coordinate math (that is G-2: Scaling Engine)
- Collision detection (G-3)
- Zone-based selectors (G-4)
- 3D coordinates (Phase 5, deferred)
