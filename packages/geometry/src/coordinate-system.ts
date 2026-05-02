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
  /** Below this value: hidden by default; visible only in the review panel. Numerically equal to WARN — the warn/hide boundary is the same threshold. */
  HIDE_BELOW: 0.7,
} as const;
