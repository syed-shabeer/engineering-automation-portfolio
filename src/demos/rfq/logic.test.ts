import { describe, expect, it } from 'vitest';
import { compare, evaluateMax, suppliers } from './logic';

describe('RFQ comparison', () => {
  it('passes at the boundary and fails above it', () => {
    expect(evaluateMax(42, 42)).toBe('pass');
    expect(evaluateMax(42.1, 42)).toBe('fail');
  });

  it('updates cycle-time findings from the requirement', () => {
    const cycle = (req: number) =>
      Object.fromEntries(
        compare(req)
          .filter((f) => f.requirement === 'cycleTime')
          .map((f) => [f.supplierId, f.status]),
      );
    expect(cycle(45)).toEqual({ a: 'pass', b: 'fail' });
    expect(cycle(40)).toEqual({ a: 'fail', b: 'fail' });
    expect(cycle(48)).toEqual({ a: 'pass', b: 'pass' });
  });

  it('reports the required value it was given', () => {
    const f = compare(44).find((x) => x.supplierId === 'a' && x.requirement === 'cycleTime')!;
    expect(f.required).toBe(44);
    expect(f.quoted).toBe(42);
  });

  it('keeps every highlighted value inside its evidence excerpt and matching the number', () => {
    for (const s of suppliers) {
      for (const q of [s.cycleTime, s.toolingLead]) {
        expect(q.evidence.excerpt).toContain(q.evidence.highlight);
        expect(q.evidence.highlight).toContain(String(q.value));
      }
    }
  });
});
