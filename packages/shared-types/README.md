# @idesign/shared-types — Shared TypeScript Types

> Auto-generated TypeScript types from the JSON Schemas in `schemas/`.

## How it works

Run `pnpm types:generate` from the repo root. This reads every `*.schema.json` file in `schemas/` and produces `src/generated.ts`.

**Never hand-edit `src/generated.ts`.** Changes will be overwritten.

To change a type, change the corresponding JSON Schema, then re-run generation.

## What's exported

```typescript
import type {
  FloorPlanModel,
  Table,
  Obstacle,
  Zone,
  PointMeters,
  Product,
  Placement,
} from '@idesign/shared-types';
```

## Why JSON Schema as source of truth, not TypeScript

- JSON Schema is consumable by Python (Pydantic), JavaScript (Ajv), and any other language
- Provides runtime validation, not just compile-time types
- One schema, one truth — TypeScript types are derived, not authored

## Usage in code

```typescript
import type { FloorPlanModel } from '@idesign/shared-types';
import schema from '@idesign/schemas/floor-plan-model.schema.json';
import Ajv from 'ajv';

const validate = new Ajv({ strict: false }).compile<FloorPlanModel>(schema);

function persistFloorPlan(input: unknown): FloorPlanModel {
  if (!validate(input)) {
    throw new ValidationError(validate.errors);
  }
  return input;
}
```
