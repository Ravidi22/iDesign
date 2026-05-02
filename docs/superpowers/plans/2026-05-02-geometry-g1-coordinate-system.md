# G-1: Coordinate System Specification — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the `@idesign/geometry` package and extract coordinate system constants into `packages/geometry/src/coordinate-system.ts` so every workstream imports them rather than re-stating them.

**Architecture:** Single constants module with no runtime logic — pure TypeScript `as const` objects. Separate vitest-based test suite verifies the constant values haven't drifted. A formal Markdown spec (`docs/coordinate-system.md`) is the sign-off artifact for all four workstreams.

**Tech Stack:** TypeScript 5.4 (strict), Vitest 2.x, pnpm workspace, no external runtime dependencies for this task.

**Branch:** `geometry/G-1-coordinate-system-spec`

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `packages/geometry/package.json` | Package identity, scripts, dev deps |
| Create | `packages/geometry/tsconfig.json` | Strict TS config for the package |
| Create | `packages/geometry/vitest.config.ts` | 100% coverage gate |
| Create | `packages/geometry/src/coordinate-system.ts` | Exported runtime constants |
| Create | `packages/geometry/src/coordinate-system.test.ts` | Guards against constant drift |
| Create | `packages/geometry/src/index.ts` | Public API entry point |
| Create | `docs/coordinate-system.md` | Formal spec — sign-off artifact |

---

## Task 1: Create the branch

- [ ] **Step 1: Create and switch to branch**

```bash
git checkout -b geometry/G-1-coordinate-system-spec
```

Expected: `Switched to a new branch 'geometry/G-1-coordinate-system-spec'`

---

## Task 2: Scaffold the geometry package

**Files:**
- Create: `packages/geometry/package.json`
- Create: `packages/geometry/tsconfig.json`
- Create: `packages/geometry/vitest.config.ts`

- [ ] **Step 1: Write `packages/geometry/package.json`**

```json
{
  "name": "@idesign/geometry",
  "version": "0.0.1",
  "private": true,
  "type": "module",
  "exports": {
    ".": "./src/index.ts"
  },
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "typecheck": "tsc --noEmit",
    "build": "tsc --project tsconfig.build.json"
  },
  "devDependencies": {
    "@vitest/coverage-v8": "^2.0.0",
    "typescript": "^5.4.0",
    "vitest": "^2.0.0"
  }
}
```

- [ ] **Step 2: Write `packages/geometry/tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"]
}
```

- [ ] **Step 3: Write `packages/geometry/vitest.config.ts`**

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts'],
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
  },
});
```

- [ ] **Step 4: Install dependencies**

Run from repo root:
```bash
pnpm install
```

Expected: pnpm resolves `@idesign/geometry` as a workspace package. No errors.

- [ ] **Step 5: Commit scaffold**

```bash
git add packages/geometry/package.json packages/geometry/tsconfig.json packages/geometry/vitest.config.ts
git commit -m "chore(geometry): scaffold @idesign/geometry package"
```

---

## Task 3: Write the coordinate-system spec doc

**Files:**
- Create: `docs/coordinate-system.md`

This is the sign-off artifact. All four workstreams (V, G, F, O) must review before G-2 starts.

- [ ] **Step 1: Write `docs/coordinate-system.md`**

```markdown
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
```

- [ ] **Step 2: Commit the doc**

```bash
git add docs/coordinate-system.md
git commit -m "docs(geometry): add formal coordinate system spec (G-1 sign-off artifact)"
```

---

## Task 4: Implement coordinate-system constants (TDD)

**Files:**
- Create: `packages/geometry/src/coordinate-system.test.ts`
- Create: `packages/geometry/src/coordinate-system.ts`

- [ ] **Step 1: Write the failing test file**

Create `packages/geometry/src/coordinate-system.test.ts`:

```typescript
import { describe, expect, it } from 'vitest';
import {
  CALIBRATION_CONFIDENCE,
  COORD_ORIGIN,
  DETECTION_CONFIDENCE,
  ROTATION,
  SCHEMA_VERSION,
  WORLD_UNIT,
  Y_AXIS_DIRECTION,
} from './coordinate-system.js';

describe('WORLD_UNIT', () => {
  it('is meters', () => {
    expect(WORLD_UNIT).toBe('meters');
  });
});

describe('Y_AXIS_DIRECTION', () => {
  it('points down (matches canvas/HTML convention)', () => {
    expect(Y_AXIS_DIRECTION).toBe('down');
  });
});

describe('COORD_ORIGIN', () => {
  it('is top-left of venue bounding box', () => {
    expect(COORD_ORIGIN).toBe('top-left');
  });
});

describe('ROTATION', () => {
  it('uses degrees', () => {
    expect(ROTATION.unit).toBe('degrees');
  });

  it('is clockwise', () => {
    expect(ROTATION.direction).toBe('clockwise');
  });

  it('minimum is 0 (inclusive)', () => {
    expect(ROTATION.min).toBe(0);
  });

  it('maximum is 360 (exclusive)', () => {
    expect(ROTATION.maxExclusive).toBe(360);
  });
});

describe('SCHEMA_VERSION', () => {
  it('matches FloorPlanModel schema const value', () => {
    expect(SCHEMA_VERSION).toBe('1.0.0');
  });
});

describe('CALIBRATION_CONFIDENCE', () => {
  it('manual user calibration is 1.0 (maximum trust)', () => {
    expect(CALIBRATION_CONFIDENCE.MANUAL_USER).toBe(1.0);
  });

  it('title-block minimum is 0.95', () => {
    expect(CALIBRATION_CONFIDENCE.TITLE_BLOCK_MIN).toBe(0.95);
  });

  it('dimension-annotation minimum is 0.75', () => {
    expect(CALIBRATION_CONFIDENCE.DIMENSION_ANNOTATION_MIN).toBe(0.75);
  });

  it('UI must prompt calibration below 0.75', () => {
    expect(CALIBRATION_CONFIDENCE.PROMPT_USER_BELOW).toBe(0.75);
  });
});

describe('DETECTION_CONFIDENCE', () => {
  it('auto-accept threshold is 0.90', () => {
    expect(DETECTION_CONFIDENCE.AUTO_ACCEPT).toBe(0.90);
  });

  it('warn threshold is 0.70', () => {
    expect(DETECTION_CONFIDENCE.WARN).toBe(0.70);
  });
});
```

- [ ] **Step 2: Run tests — verify they fail**

```bash
cd packages/geometry && pnpm test
```

Expected: FAIL — `Cannot find module './coordinate-system.js'`

- [ ] **Step 3: Implement `packages/geometry/src/coordinate-system.ts`**

```typescript
/** Canonical world unit. All FloorPlanModel coordinates are in this unit. */
export const WORLD_UNIT = 'meters' as const;

/**
 * Y-axis direction. Positive Y is further DOWN the canvas.
 * Matches Konva, HTML Canvas, and CSS conventions — no flip needed on render.
 */
export const Y_AXIS_DIRECTION = 'down' as const;

/**
 * World coordinate origin. Position (0, 0) is the top-left corner of the
 * venue bounding box, not the PDF page origin.
 */
export const COORD_ORIGIN = 'top-left' as const;

/** Rotation convention for all elements in the FloorPlanModel. */
export const ROTATION = {
  unit: 'degrees',
  direction: 'clockwise',
  min: 0,
  maxExclusive: 360,
} as const;

/**
 * FloorPlanModel schema version this package expects.
 * Matches the `schemaVersion` const in floor-plan-model.schema.json.
 * Consumers must check this before processing any model.
 */
export const SCHEMA_VERSION = '1.0.0' as const;

/**
 * Calibration confidence thresholds.
 * Source: docs/coordinate-system.md and docs/04-floor-plan-model.md.
 */
export const CALIBRATION_CONFIDENCE = {
  /** User manually calibrated — maximum trust. */
  MANUAL_USER: 1.0,
  /** Parsed directly from PDF title block scale notation (e.g. "1:50"). */
  TITLE_BLOCK_MIN: 0.95,
  /** Derived from explicit dimension annotation lines in the PDF. */
  DIMENSION_ANNOTATION_MIN: 0.75,
  /** UI must prompt user to manually calibrate when confidence is below this. */
  PROMPT_USER_BELOW: 0.75,
} as const;

/**
 * Detection confidence thresholds for table rendering in the 2D Studio.
 * Source: docs/04-floor-plan-model.md confidence-based UI rendering table.
 */
export const DETECTION_CONFIDENCE = {
  /** At or above this value: solid outline, auto-accepted, no affordance. */
  AUTO_ACCEPT: 0.9,
  /** At or above this value (but below AUTO_ACCEPT): yellow halo + confirm affordance. */
  WARN: 0.7,
  /** Below WARN: hidden by default, visible only in the review panel. */
} as const;
```

- [ ] **Step 4: Run tests — verify they pass**

```bash
cd packages/geometry && pnpm test
```

Expected: All tests PASS.

- [ ] **Step 5: Run coverage — verify 100%**

```bash
cd packages/geometry && pnpm test:coverage
```

Expected: `Statements: 100% | Branches: 100% | Functions: 100% | Lines: 100%`

- [ ] **Step 6: Run typecheck**

```bash
cd packages/geometry && pnpm typecheck
```

Expected: No errors.

- [ ] **Step 7: Commit**

```bash
git add packages/geometry/src/coordinate-system.ts packages/geometry/src/coordinate-system.test.ts
git commit -m "feat(geometry): add coordinate system constants (G-1)"
```

---

## Task 5: Wire up the package entry point

**Files:**
- Create: `packages/geometry/src/index.ts`

- [ ] **Step 1: Write `packages/geometry/src/index.ts`**

```typescript
export {
  CALIBRATION_CONFIDENCE,
  COORD_ORIGIN,
  DETECTION_CONFIDENCE,
  ROTATION,
  SCHEMA_VERSION,
  WORLD_UNIT,
  Y_AXIS_DIRECTION,
} from './coordinate-system.js';
```

- [ ] **Step 2: Typecheck again to confirm the export chain is clean**

```bash
cd packages/geometry && pnpm typecheck
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add packages/geometry/src/index.ts
git commit -m "chore(geometry): wire up package entry point"
```

---

## Task 6: Validate fixture against schema (sanity check)

The schema was already authored. Confirm it still validates cleanly against the fixture after all our changes.

- [ ] **Step 1: Run schema validation from repo root**

```bash
cd C:/Projects/iDesign && pnpm schemas:validate
```

Expected: `fixtures/floor-plans/sample-wedding-5-tables.json` — valid. No errors.

- [ ] **Step 2: If invalid, do NOT change the schema to make it pass**

Stop and escalate to the User. The fixture and the schema must agree — if they don't, that's a contract conflict that all four workstreams need to review.

---

## Self-Review Checklist

### Spec coverage
- [x] `WORLD_UNIT` — covers "Unit: meters" from `docs/04-floor-plan-model.md`
- [x] `Y_AXIS_DIRECTION` — covers "Y-axis points DOWN"
- [x] `COORD_ORIGIN` — covers "Origin at top-left"
- [x] `ROTATION` — covers "Rotation in degrees clockwise, range [0, 360)"
- [x] `SCHEMA_VERSION` — covers "consumers MUST check the version"
- [x] `CALIBRATION_CONFIDENCE` — covers all four threshold values from the model doc
- [x] `DETECTION_CONFIDENCE` — covers AUTO_ACCEPT (0.90) and WARN (0.70) from the UI table
- [x] `docs/coordinate-system.md` — sign-off artifact for all four workstreams
- [x] Package scaffold — unblocks G-2 through G-4

### Placeholder scan
None found.

### Type consistency
All exports in `coordinate-system.ts` match the names imported in `coordinate-system.test.ts` and re-exported from `index.ts`.

---

## Notes for G-2 (next task)

Before starting G-2 (Scaling Engine: `worldToCanvas`, `canvasToWorld`, `productSizeOnCanvas`):

1. Run `pnpm types:generate` from repo root to generate `packages/shared-types/src/generated.ts`
2. Set up `packages/shared-types/package.json` so `@idesign/geometry` can add it as a workspace dep
3. Add `"@idesign/shared-types": "workspace:*"` to geometry's `package.json` dependencies
4. Import `PointMeters`, `Calibration` types from `@idesign/shared-types` in the scaling functions

G-2 is unblocked once this plan's commits land on main and `docs/coordinate-system.md` is signed off.
