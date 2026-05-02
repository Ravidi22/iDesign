# 05 — Product Form Specification

> Hard MVP requirement: the User must be able to add their real catalog through a self-service form. This is the form's spec.

## Why this matters

The User has stated they will provide a real catalog later, but in the meantime they will use the form to add products themselves. The form is therefore not just an admin screen — it's a **primary product surface** that the User will personally evaluate.

## Form fields

| Field | Type | Required | Validation | Notes |
|---|---|---|---|---|
| `name.he` | text input | yes | 1–200 chars | Hebrew display name. Primary. |
| `name.en` | text input | no | 0–200 chars | English. Falls back to Hebrew when empty. |
| `sku` | text input | yes | 1–64 chars, unique per workspace | Used by packing list. |
| `category` | dropdown | yes | one of 6 enums | `table_decor`, `floor`, `ceiling`, `linen`, `lighting`, `structural` |
| `layer` | dropdown | yes | one of 3 enums | `tables`, `floor`, `ceiling` — drives where it can be placed in studio |
| `width` (cm) | number input | yes | 1–1000 | Real-world width |
| `depth` (cm) | number input | yes | 1–1000 | Real-world depth |
| `height` (cm) | number input | yes | 1–1000 | Real-world height; reserved for Phase 5 (3D) |
| `weightKg` | number input | no | ≥0 | For packing list totals |
| `storageZone` | text input | no | 0–100 chars | Free-form, e.g. "Zone B / Shelf 4" |
| `thumbnail` | file upload | yes | PNG/JPG, ≤5MB | Auto-thumbnail on upload |
| `tags` | chip input | no | up to 20 chips, ≤40 chars each | Free-form labels |

## Field defaults and category-layer mapping

When the User selects a `category`, suggest a `layer` automatically (but allow override):

| Category | Suggested layer |
|---|---|
| `table_decor` | `tables` |
| `linen` | `tables` |
| `floor` | `floor` |
| `ceiling` | `ceiling` |
| `lighting` | `ceiling` (most lighting hangs) |
| `structural` | `floor` (most structural sits) |

## UX requirements

- **Primary language: Hebrew (RTL).** Form labels, placeholders, errors, helper text — all in Hebrew first.
- **Inline validation.** Errors appear under the field on blur, not in a summary at the top.
- **Friendly errors in Hebrew.** Not "invalid input" — explain what's wrong and how to fix it.
- **Image preview.** Thumbnail preview appears next to the file input as soon as a file is selected; before upload completes.
- **"Save and add another"** button is the primary action. Designers add in batches.
- **"Save and close"** is secondary.
- **No autosave.** Explicit save only. Avoid silent partial-state weirdness.
- **Keyboard navigation.** Tab order works; Enter in any field focuses the next; Cmd/Ctrl+Enter saves.
- **Time-to-add target: <60 seconds per product** (measured during PM self-test).

## CSV bulk import (secondary path)

For when the User has a real catalog to load:

- Accepts CSV with UTF-8 encoding and BOM
- Required columns: `sku`, `name_he`, `category`, `layer`, `width_cm`, `depth_cm`, `height_cm`
- Optional columns: `name_en`, `weight_kg`, `storage_zone`, `tags` (semicolon-separated), `thumbnail_url`
- Rows with errors are reported with line numbers; valid rows imported, invalid ones skipped
- Import 100 products in under 30 seconds

## Edit form

- Reuses the same component
- All fields editable
- SKU change requires confirmation (it appears in historical packing lists)
- Image replacement triggers re-thumbnail

## Delete behavior

- **Soft delete only.** Sets `archivedAt` to current timestamp.
- **Hard delete blocked** if the product is currently placed in any active project. Show error: "Cannot delete — product is used in N projects."
- **Archived products** are hidden from the catalog browser by default but visible in an "Archive" filter and still appear correctly in historical packing lists.

## API endpoints (for Agent O)

```
POST   /api/products                Create
GET    /api/products                List with filters
GET    /api/products/:id            Read
PATCH  /api/products/:id            Update
DELETE /api/products/:id            Soft delete (sets archivedAt)
POST   /api/products/import         CSV bulk import
GET    /api/products/:id/thumbnail  Signed URL for thumbnail
```

All endpoints enforce workspace scoping via JWT. Cross-workspace access is impossible by construction.

## Definition of Done

- All fields above implemented and persisted via API
- Self-test: PM and one engineer each add 20 mock products without instructions; average time per product <60s
- CSV import accepts the documented format and imports 100 products in under 30s
- Form fully bilingual (Hebrew RTL primary)
- E2E test covers create → edit → delete → archive recovery
- A11y review passes (form is keyboard-only operable)
