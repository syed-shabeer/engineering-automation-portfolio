import { describe, expect, it } from 'vitest';
import { checkContactWidth, checkOverlap, evaluate, locations } from './logic';

const byId = (id: string) => locations.find((l) => l.id === id)!;

describe('DTM door review sample logic', () => {
  it('applies the demo contact-width window inclusively', () => {
    expect(checkContactWidth(6.0)).toBe('pass');
    expect(checkContactWidth(10.0)).toBe('pass');
    expect(checkContactWidth(5.99)).toBe('fail');
    expect(checkContactWidth(10.01)).toBe('fail');
  });

  it('applies the demo minimum overlap inclusively', () => {
    expect(checkOverlap(4.0)).toBe('pass');
    expect(checkOverlap(3.99)).toBe('fail');
  });

  it('only evaluates overlap at profile-change locations', () => {
    for (const l of locations) {
      const r = evaluate(l);
      if (!l.profileChange) expect(r.overlap).toBeNull();
      else if (l.section) expect(r.overlap).not.toBeNull();
    }
  });

  it('keeps contact width and overlap as separate measurements', () => {
    const c = evaluate(byId('C'));
    expect(c.contact?.value).toBe(6.4);
    expect(c.overlap?.value).toBe(3.1);
    expect(c.contact?.status).toBe('pass');
    expect(c.overlap?.status).toBe('fail');
    expect(c.overall).toBe('fail');
  });

  it('reports unavailable geometry as not-evaluable, distinct from pass and fail', () => {
    const f = evaluate(byId('F'));
    expect(f.overall).toBe('not-evaluable');
    expect(f.contact).toBeNull();
  });

  it('covers pass, fail and not-evaluable outcomes in the sample set', () => {
    expect(new Set(locations.map((l) => evaluate(l).overall))).toEqual(new Set(['pass', 'fail', 'not-evaluable']));
  });
});
