# 04 — FloorPlanModel Reference

> The master data contract. Every component reads from or writes to this structure.

## Coordinate system

- **Unit:** meters (canonical world unit)
- **Origin:** top-left corner of the venue bounding box
- **Y-axis:** points DOWN (matches HTML/canvas convention to avoid an extra transform)
- **Rotation:** degrees clockwise; 0 = unrotated; range `[0, 360)`

## Why these choices

- **Meters, not pixels:** The same FloorPlanModel renders correctly at any zoom level. Pixel values are computed at render time from `calibration.pixelsPerMeter`.
- **Y-down:** Konva, the HTML canvas, and most 2D libraries use Y-down. Picking Y-up would force a flip on every render and every event.
- **Top-left origin:** Matches PDF coordinate convention and how iPlan exports tables.
- **Axis-aligned zones for MVP:** Rotated zones would require oriented-bounding-box collision math — significant complexity for marginal value at this stage.

## Schema location

The authoritative schema is at `schemas/floor-plan-model.schema.json` (JSON Schema draft 2020-12).

TypeScript types are auto-generated from it into `packages/shared-types/src/floor-plan-model.ts`. Never hand-edit the TS types.

## Versioning

- `schemaVersion` field is a const string (currently `"1.0.0"`)
- Bump on any breaking change
- Consumers MUST check the version and refuse to process unknown versions
- Migration scripts go in `apps/api/migrations/floor-plan-versions/`

## Field-by-field reference

### Top level

| Field | Required | Notes |
|---|---|---|
| `schemaVersion` | yes | Currently `"1.0.0"` |
| `floorPlanId` | yes | `fp_` prefix + 16+ chars |
| `projectId` | yes | `proj_` prefix |
| `sourcePdfKey` | yes | S3 key for the original PDF |
| `calibration` | yes | See below |
| `venue` | yes | Bounding box dimensions |
| `tables` | yes | Array; can be empty |
| `obstacles` | no | Columns, walls, fixed bars |
| `zones` | no | Designer-drawn rectangles |
| `version` | yes | Bumped on every save |
| `editedBy` | no | Last editor user ID |
| `createdAt` / `updatedAt` | yes / no | ISO 8601 |

### Calibration

```json
{
  "pixelsPerMeter": 47.2,
  "confidence": 0.94,
  "source": "title_block"
}
```

**Confidence scale:**
- `1.0` — User manually calibrated (highest trust)
- `0.95+` — Read directly from PDF title block scale notation
- `0.75–0.94` — Derived from dimension annotations
- `<0.75` — Default fallback; UI must prompt user to calibrate

**Source values:**
- `title_block` — Found "1:50" or similar in title block
- `dimension_annotation` — Found explicit dimension lines
- `manual_user` — User clicked two points and entered the real distance
- `default_fallback` — None of the above worked

### Tables

Every table requires `id`, `type`, `position`, `rotationDeg`, `detectionConfidence`.

Required dimensions vary by type:
- `round` → `diameterM` is required
- `square`, `rectangular`, `knights` → `widthM` and `depthM` are required
- `stage`, `dance_floor`, `bar` → `widthM` and `depthM` are required

Example round table:
```json
{
  "id": "t_001abc",
  "type": "round",
  "label": "12",
  "diameterM": 1.8,
  "capacity": 10,
  "position": { "xM": 4.2, "yM": 6.5 },
  "rotationDeg": 0,
  "detectionConfidence": 0.97,
  "userConfirmed": false
}
```

Example knights' table:
```json
{
  "id": "t_002def",
  "type": "knights",
  "label": "ראש",
  "widthM": 6.0,
  "depthM": 1.2,
  "capacity": 16,
  "position": { "xM": 12.0, "yM": 2.0 },
  "rotationDeg": 90,
  "detectionConfidence": 1.0,
  "userConfirmed": true
}
```

### Position semantics

- `position.xM`, `position.yM` is the **center** of the table's bounding box
- Rotation is applied around this center point
- For irregular shapes (knights' tables), the bounding box is the OBB after rotation

### Confidence-based UI rendering

Frontend (Agent F) renders tables differently based on `detectionConfidence` AND `userConfirmed`:

| Confidence | userConfirmed | UI treatment |
|---|---|---|
| ≥ 0.90 | false | Solid outline, no halo (auto-accepted) |
| 0.70–0.89 | false | Yellow halo + "click to confirm" affordance |
| < 0.70 | false | Hidden by default; visible in "review" panel only |
| any | true | Solid outline, designer has signed off |

## Sample full document

See `fixtures/floor-plans/sample-wedding-300-tables.json` for a realistic example.

## Validation

All persistence operations validate against the schema using `ajv`:

```typescript
import Ajv from 'ajv';
import schema from '@idesign/schemas/floor-plan-model.schema.json';
const validate = new Ajv().compile(schema);

if (!validate(model)) {
  throw new ValidationError(validate.errors);
}
```

## Common mistakes

1. **Storing pixel coordinates** — never. Always meters.
2. **Forgetting Y-down** — `position.yM = 5` is 5 meters BELOW the origin, not above.
3. **Mutating the model directly in React** — always treat as immutable; produce a new version on every change.
4. **Skipping version bump on save** — Agent O's persistence layer must increment `version` atomically.
5. **Using the schema's TS types as a public API** — they're auto-generated; consumers should import from `@idesign/shared-types`, not from the schema file.
