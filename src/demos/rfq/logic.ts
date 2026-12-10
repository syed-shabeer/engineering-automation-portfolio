import type { Status } from '../../components/common';

export interface Evidence {
  document: string;
  section: string;
  /** Verbatim excerpt from the fictional quotation. */
  excerpt: string;
  /** Substring of `excerpt` that holds the quoted value. */
  highlight: string;
}

export interface QuotedValue {
  value: number;
  evidence: Evidence;
}

export interface Supplier {
  id: string;
  name: string;
  cycleTime: QuotedValue;
  toolingLead: QuotedValue;
}

export type RequirementKey = 'cycleTime' | 'toolingLead';

export interface Finding {
  supplierId: string;
  requirement: RequirementKey;
  label: string;
  unit: string;
  quoted: number;
  required: number;
  status: Status;
  evidence: Evidence;
}

export const RFQ = {
  id: 'RFQ-DEMO-001',
  title: 'Stamped bracket, 2-piece weld assembly (fictional)',
  defaultCycleTime: 45,
  toolingLeadMax: 16,
};

export const suppliers: Supplier[] = [
  {
    id: 'a',
    name: 'Supplier A (Northfield Stamping)',
    cycleTime: {
      value: 42,
      evidence: {
        document: 'Quotation Q-A-1042 (fictional)',
        section: 'Section 3.2, Process capability',
        excerpt:
          'Based on a progressive die at 1 stroke per cycle, we quote a cycle time of 42 s per part including part transfer.',
        highlight: '42 s per part',
      },
    },
    toolingLead: {
      value: 18,
      evidence: {
        document: 'Quotation Q-A-1042 (fictional)',
        section: 'Section 5.1, Delivery',
        excerpt:
          'Tooling design, build and tryout will be completed 18 weeks after receipt of a purchase order.',
        highlight: '18 weeks',
      },
    },
  },
  {
    id: 'b',
    name: 'Supplier B (Lakeside Metalworks)',
    cycleTime: {
      value: 48,
      evidence: {
        document: 'Quotation Q-B-2207 (fictional)',
        section: 'Section 2.4, Production rate',
        excerpt:
          'Estimated cycle time for the bracket is 48 s per part using a two-station transfer die.',
        highlight: '48 s per part',
      },
    },
    toolingLead: {
      value: 12,
      evidence: {
        document: 'Quotation Q-B-2207 (fictional)',
        section: 'Section 6, Lead times',
        excerpt: 'Tooling lead time from purchase order to first-off samples: 12 weeks.',
        highlight: '12 weeks',
      },
    },
  },
];

/** Both requirements are maximums: the quoted value passes when it is at or below the limit. */
export function evaluateMax(quoted: number, required: number): Status {
  return quoted <= required ? 'pass' : 'fail';
}

export function compare(requiredCycleTime: number): Finding[] {
  const findings: Finding[] = [];
  for (const s of suppliers) {
    findings.push({
      supplierId: s.id,
      requirement: 'cycleTime',
      label: 'Cycle time (max)',
      unit: 's',
      quoted: s.cycleTime.value,
      required: requiredCycleTime,
      status: evaluateMax(s.cycleTime.value, requiredCycleTime),
      evidence: s.cycleTime.evidence,
    });
    findings.push({
      supplierId: s.id,
      requirement: 'toolingLead',
      label: 'Tooling lead time (max)',
      unit: 'weeks',
      quoted: s.toolingLead.value,
      required: RFQ.toolingLeadMax,
      status: evaluateMax(s.toolingLead.value, RFQ.toolingLeadMax),
      evidence: s.toolingLead.evidence,
    });
  }
  return findings;
}

export function summarise(findings: Finding[], supplierId: string): { passed: number; total: number } {
  const own = findings.filter((f) => f.supplierId === supplierId);
  return { passed: own.filter((f) => f.status === 'pass').length, total: own.length };
}
