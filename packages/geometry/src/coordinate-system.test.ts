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

  it('hide-below threshold is 0.70 (same boundary as warn)', () => {
    expect(DETECTION_CONFIDENCE.HIDE_BELOW).toBe(0.70);
  });
});
