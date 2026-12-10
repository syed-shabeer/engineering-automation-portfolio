import { describe, expect, it } from 'vitest';
import { DRAWING, checkDimensions, featurePlan, holeSpacing, revisions } from './logic';

describe('CAD Pilot sample revisions', () => {
  it('flags only the hole spacing in revision A', () => {
    const failed = checkDimensions(revisions[0].model).filter((c) => c.status === 'fail');
    expect(failed.map((c) => c.key)).toEqual(['holeSpacing']);
    expect(failed[0]).toMatchObject({ drawing: 60, model: 50 });
  });

  it('passes every dimension in revision B', () => {
    expect(checkDimensions(revisions[1].model).every((c) => c.status === 'pass')).toBe(true);
    expect(holeSpacing(revisions[1].model)).toBe(holeSpacing(DRAWING));
  });

  it('derives the feature plan from the revision values', () => {
    expect(featurePlan(revisions[0].model)[3].text).toContain('50 mm from hole 1');
    expect(featurePlan(revisions[1].model)[3].text).toContain('60 mm from hole 1');
  });
});
