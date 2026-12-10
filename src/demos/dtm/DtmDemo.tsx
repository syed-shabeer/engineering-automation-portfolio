import { useState } from 'react';
import { DemoShell } from '../../components/DemoShell';
import { StatusBadge } from '../../components/common';
import { DEMO_TOLERANCES, evaluate, locations } from './logic';
import { DoorSchematic, SectionSchematic } from './Schematics';

export default function DtmDemo() {
  const [selectedId, setSelectedId] = useState('C');
  const loc = locations.find((l) => l.id === selectedId)!;
  const result = evaluate(loc);

  return (
    <DemoShell
      slug="dtm-door-review"
      title="DTM App for Door Design Reviews"
      badges={<span className="badge badge-sim">Illustrative tolerances</span>}
      problem="In a door design review, hem geometry has to be measured at many locations. Contact width and hem overlap are easy to confuse, and some locations cannot be measured at all."
      action="Select a lettered location on the door schematic. The cross-section and its measurements update. Location C is a good start."
      result="A hem cross-section with contact width and, at profile-change locations only, hem overlap, each with a pass/fail status. Locations whose geometry is incomplete get a separate “Cannot evaluate” status."
    >
      <div className="dtm-grid">
        <section className="panel" aria-labelledby="door-h">
          <h3 id="door-h">1. Select a location</h3>
          <DoorSchematic selectedId={selectedId} onSelect={setSelectedId} />
          <ul className="legend" aria-label="Marker legend">
            <li>
              <span className="swatch swatch-ok" aria-hidden="true" /> Pass
            </li>
            <li>
              <span className="swatch swatch-bad" aria-hidden="true" /> Fail
            </li>
            <li>
              <span className="swatch swatch-na" aria-hidden="true" /> Cannot evaluate
            </li>
          </ul>
        </section>

        <section className="panel" aria-labelledby="sec-h">
          <h3 id="sec-h">2. Cross-section and measurements</h3>
          <p role="status" className="loc-title">
            <strong>
              Location {loc.id}: {loc.name}
            </strong>
            {loc.profileChange && <span className="badge badge-pc">Profile change</span>}
          </p>
          <SectionSchematic loc={loc} />

          <div className="table-wrap">
            <table>
              <caption className="sr-only">Measurements at location {loc.id}</caption>
              <thead>
                <tr>
                  <th scope="col">Measurement</th>
                  <th scope="col">Value</th>
                  <th scope="col">Demo tolerance</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    Contact width
                    <span className="cell-note">inner-to-outer panel contact</span>
                  </th>
                  <td>{result.contact ? `${result.contact.value.toFixed(1)} mm` : '—'}</td>
                  <td>
                    {DEMO_TOLERANCES.contactWidth.min.toFixed(1)}–{DEMO_TOLERANCES.contactWidth.max.toFixed(1)} mm
                  </td>
                  <td>
                    <StatusBadge status={result.contact?.status ?? 'not-evaluable'} />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Hem overlap
                    <span className="cell-note">hem return over the inner flange</span>
                  </th>
                  {result.overlap ? (
                    <>
                      <td>{result.overlap.value.toFixed(1)} mm</td>
                      <td>≥ {DEMO_TOLERANCES.hemOverlapMin.toFixed(1)} mm</td>
                      <td>
                        <StatusBadge status={result.overlap.status} />
                      </td>
                    </>
                  ) : (
                    <td colSpan={3} className="muted">
                      {loc.section
                        ? 'Not checked: this location is not marked as a profile change.'
                        : 'Cannot be measured: section geometry is incomplete.'}
                    </td>
                  )}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overall">
            <span>Location result:</span> <StatusBadge status={result.overall} />
          </div>
          {loc.unavailableReason && <p className="callout callout-na">{loc.unavailableReason}</p>}
        </section>
      </div>

      <section className="panel" aria-labelledby="sum-h">
        <h3 id="sum-h">All sample locations</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Location</th>
                <th scope="col">Profile change</th>
                <th scope="col">Result</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((l) => (
                <tr key={l.id} className={l.id === selectedId ? 'row-selected' : undefined}>
                  <th scope="row">
                    {l.id}: {l.name}
                  </th>
                  <td>{l.profileChange ? 'Yes' : 'No'}</td>
                  <td>
                    <StatusBadge status={evaluate(l).overall} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted small">
          Schematics are original and simplified. Tolerances are illustrative demo values, not taken from any
          engineering standard, and no vehicle program is represented.
        </p>
      </section>
    </DemoShell>
  );
}
