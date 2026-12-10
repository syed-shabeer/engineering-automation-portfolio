import { useId, useState } from 'react';
import { DemoShell } from '../../components/DemoShell';
import { StatusBadge } from '../../components/common';
import { RFQ, compare, suppliers, summarise } from './logic';
import type { Evidence, Finding } from './logic';

function Excerpt({ evidence }: { evidence: Evidence }) {
  const i = evidence.excerpt.indexOf(evidence.highlight);
  const before = evidence.excerpt.slice(0, i);
  const after = evidence.excerpt.slice(i + evidence.highlight.length);
  return (
    <blockquote>
      &ldquo;{before}
      <mark>{evidence.highlight}</mark>
      {after}&rdquo;
    </blockquote>
  );
}

function FindingRow({ f, open, onToggle }: { f: Finding; open: boolean; onToggle: () => void }) {
  const panelId = useId();
  return (
    <>
      <tr>
        <th scope="row">{f.label}</th>
        <td>
          <span className="label-sm">Quoted</span> {f.quoted} {f.unit}
        </td>
        <td>
          <span className="label-sm">Required</span> ≤ {f.required} {f.unit}
        </td>
        <td>
          <StatusBadge status={f.status} />
        </td>
        <td>
          <button
            type="button"
            className="btn btn-small"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
          >
            {open ? 'Hide evidence' : 'View evidence'}
            <span className="sr-only">
              {' '}
              for {f.label}, {suppliers.find((s) => s.id === f.supplierId)?.name}
            </span>
          </button>
        </td>
      </tr>
      <tr className="evidence-row" hidden={!open} id={panelId}>
        <td colSpan={5}>
          <p className="evidence-meta">
            {f.evidence.document} &middot; {f.evidence.section}
          </p>
          <Excerpt evidence={f.evidence} />
        </td>
      </tr>
    </>
  );
}

export default function RfqDemo() {
  const [required, setRequired] = useState(RFQ.defaultCycleTime);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const inputId = useId();
  const findings = compare(required);

  return (
    <DemoShell
      slug="rfq-comparison"
      title="RFQ Comparison Tool"
      problem="Supplier quotations arrive as long documents, and checking each stated value against the RFQ requirement by hand is slow and easy to get wrong."
      action="Change the cycle-time requirement and watch both fictional suppliers being re-checked. Open the evidence for any finding to see the quotation text it came from."
      result="A side-by-side table of quoted value, required value and pass/fail for each supplier, computed from the sample values, with the supporting excerpt one click away."
    >
      <div className="panel">
        <p className="muted">
          <strong>{RFQ.id}</strong>: {RFQ.title}. Two fictional quotations are compared against the
          requirements below. Tooling lead time is fixed at ≤ {RFQ.toolingLeadMax} weeks.
        </p>

        <div className="control">
          <label htmlFor={inputId}>
            Required cycle time (maximum): <strong>{required} s</strong>
          </label>
          <input
            id={inputId}
            type="range"
            min={36}
            max={60}
            step={1}
            value={required}
            onChange={(e) => setRequired(Number(e.target.value))}
            aria-valuetext={`${required} seconds`}
          />
          <div className="range-scale" aria-hidden="true">
            <span>36 s</span>
            <span>60 s</span>
          </div>
        </div>
      </div>

      <div className="supplier-grid">
        {suppliers.map((s) => {
          const sum = summarise(findings, s.id);
          const own = findings.filter((f) => f.supplierId === s.id);
          return (
            <section key={s.id} className="panel" aria-labelledby={`sup-${s.id}`}>
              <h3 id={`sup-${s.id}`}>{s.name}</h3>
              <p className="muted" role="status">
                {sum.passed} of {sum.total} requirements met
              </p>
              <div className="table-wrap">
                <table>
                  <caption className="sr-only">Findings for {s.name}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Requirement</th>
                      <th scope="col">Quoted value</th>
                      <th scope="col">Required value</th>
                      <th scope="col">Result</th>
                      <th scope="col">Evidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {own.map((f) => {
                      const key = `${f.supplierId}-${f.requirement}`;
                      return (
                        <FindingRow
                          key={key}
                          f={f}
                          open={openKey === key}
                          onToggle={() => setOpenKey(openKey === key ? null : key)}
                        />
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
      <p className="muted small">
        Pass means the quoted value is at or below the required maximum. Quotation text is
        fictional and written for this demo.
      </p>
    </DemoShell>
  );
}
