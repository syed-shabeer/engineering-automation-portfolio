import { useState } from 'react';
import { DemoShell } from '../../components/DemoShell';
import { StatusBadge } from '../../components/common';
import { DrawingSvg } from './DrawingSvg';
import { Plate3D } from './Plate3D';
import { checkDimensions, featurePlan, revisions } from './logic';

export default function CadDemo() {
  const [revId, setRevId] = useState<'rev-a' | 'rev-b'>('rev-a');
  const rev = revisions.find((r) => r.id === revId)!;
  const checks = checkDimensions(rev.model);
  const plan = featurePlan(rev.model);
  const failedKeys = new Set(checks.filter((c) => c.status === 'fail').map((c) => c.key));
  const changed = checks.filter((c) => c.status === 'fail');

  return (
    <DemoShell
      slug="cad-pilot"
      title="CAD Pilot"
      badges={<span className="badge badge-sim">Recorded example</span>}
      notice="This is a recorded example using two prebuilt revisions. The website does not run an AI model, and it cannot read uploaded drawings or generate arbitrary CAD."
      problem="Turning a dimensioned drawing into a CAD model is repetitive, and a wrong dimension can slip through unless someone compares the model with the drawing."
      action="Switch between two sample revisions of the model. Compare the drawing, the feature plan and the 3D preview, and look at the highlighted dimension."
      result="A feature plan, a browser-rendered 3D model and a dimension check against the drawing. Revision A has incorrect hole spacing; Revision B matches the drawing."
    >
      <fieldset className="segmented">
        <legend>Sample revision</legend>
        {revisions.map((r) => (
          <label key={r.id} className={r.id === revId ? 'seg seg-on' : 'seg'}>
            <input
              type="radio"
              name="revision"
              value={r.id}
              checked={r.id === revId}
              onChange={() => setRevId(r.id)}
            />
            <span>{r.name}</span>
          </label>
        ))}
      </fieldset>

      <p className="muted" role="status">
        <strong>{rev.name}:</strong> {rev.summary}
      </p>

      {changed.length > 0 ? (
        <p className="callout callout-fail">
          <strong>Changed dimension:</strong> {changed[0].label} is {changed[0].model} mm in the model but{' '}
          {changed[0].drawing} mm on the drawing.
        </p>
      ) : (
        <p className="callout callout-pass">
          <strong>All dimensions match the drawing.</strong> Hole spacing is {checks.find((c) => c.key === 'holeSpacing')!.model} mm.
        </p>
      )}

      <div className="cad-grid">
        <section className="panel" aria-labelledby="dw-h">
          <h3 id="dw-h">1. Sample drawing</h3>
          <DrawingSvg model={rev.model} />
        </section>
        <section className="panel" aria-labelledby="plan-h">
          <h3 id="plan-h">2. Feature plan</h3>
          <ol className="plan">
            {plan.map((s) => {
              const flagged = s.dimension !== undefined && failedKeys.has(s.dimension);
              return (
                <li key={s.id} className={flagged ? 'plan-flag' : undefined}>
                  {s.text}
                  {flagged && <strong> (differs from drawing)</strong>}
                </li>
              );
            })}
          </ol>
        </section>
        <section className="panel" aria-labelledby="m3d-h">
          <h3 id="m3d-h">3. 3D preview</h3>
          <Plate3D model={rev.model} />
        </section>
        <section className="panel" aria-labelledby="chk-h">
          <h3 id="chk-h">4. Dimension check</h3>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Model dimensions compared with the drawing</caption>
              <thead>
                <tr>
                  <th scope="col">Dimension</th>
                  <th scope="col">Drawing</th>
                  <th scope="col">Model</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {checks.map((c) => (
                  <tr key={c.key} className={c.status === 'fail' ? 'row-fail' : undefined}>
                    <th scope="row">{c.label}</th>
                    <td>{c.drawing} mm</td>
                    <td>{c.model} mm</td>
                    <td>
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DemoShell>
  );
}
