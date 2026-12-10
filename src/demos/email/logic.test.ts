import { describe, expect, it } from 'vitest';
import { messages } from './data';
import { ALL_SENDERS, searchMessages } from './logic';

describe('email archive search', () => {
  it('returns everything, newest first, for an empty query', () => {
    const r = searchMessages(messages, '', ALL_SENDERS);
    expect(r).toHaveLength(messages.length);
    expect(r[0].date >= r[r.length - 1].date).toBe(true);
  });

  it('matches by subject or body keyword, case-insensitively', () => {
    expect(searchMessages(messages, 'HEM', ALL_SENDERS).length).toBeGreaterThan(1);
    expect(searchMessages(messages, 'transfer die', ALL_SENDERS).map((m) => m.id)).toEqual(['m2']);
  });

  it('requires all terms to match', () => {
    expect(searchMessages(messages, 'hem supplier', ALL_SENDERS)).toEqual([]);
  });

  it('filters by sender and combines with the query', () => {
    const marcus = 'marcus.lindqvist@example.invalid';
    expect(searchMessages(messages, '', marcus).every((m) => m.fromAddress === marcus)).toBe(true);
    expect(searchMessages(messages, 'hem', marcus)).toEqual([]);
  });

  it('only uses reserved example.invalid addresses', () => {
    expect(messages.every((m) => m.fromAddress.endsWith('@example.invalid'))).toBe(true);
  });
});
