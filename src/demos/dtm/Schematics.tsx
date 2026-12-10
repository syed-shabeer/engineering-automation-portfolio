import { DEMO_TOLERANCES, evaluate, locations } from './logic';
import type { DoorLocation } from './logic';

/** Original schematic of a door with a hemmed perimeter. Not a real vehicle. */
export function DoorSchematic({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div className="door-wrap">
      <svg viewBox="0 0 400 300" className="door-svg" role="img" aria-label="Schematic outline of a door with a dashed hem line around its edge. Lettered markers A to F are buttons placed around the hem.">
        <path
          d="M40 250 L40 80 Q40 55 65 50 L300 38 Q340 36 352 70 L360 250 Q360 262 348 262 L52 262 Q40 262 40 250 Z"
          className="door-body"
        />
        <path d="M70 110 L70 82 L300 70 L334 110 Z" className="door-window" />
        <path
          d="M46 250 L46 80 Q46 61 68 56 L300 44 Q334 42 346 71 L354 250 Q354 256 348 256 L52 256 Q46 256 46 250 Z"
          className="door-hem"
        />
        <text x="200" y="190" textAnchor="middle" className="door-label">
          Door schematic (not a real vehicle)
        </text>
      </svg>
      {locations.map((l) => {
        const o = evaluate(l).overall;
        return (
          <button
            key={l.id}
            type="button"
            className={`marker marker-${o}${l.id === selectedId ? ' marker-on' : ''}`}
            style={{ left: `${l.pos.x}%`, top: `${l.pos.y}%` }}
            aria-pressed={l.id === selectedId}
            aria-label={`Location ${l.id}: ${l.name}${l.profileChange ? ', profile change' : ''}`}
            onClick={() => onSelect(l.id)}
          >
            {l.id}
          </button>
        );
      })}
    </div>
  );
}

const S = 14; // px per mm (schematic exaggerates sheet thickness)
const XL = 70;
const Y_TOP = 98;
const Y_MID = 106;
const Y_BOT = 114;
const FLANGE_START = XL + 10;

function Dim({ x1, x2, y, label, cls }: { x1: number; x2: number; y: number; label: string; cls: string }) {
  return (
    <g className={`dim ${cls}`}>
      <line x1={x1} y1={y - 6} x2={x1} y2={y + 6} className="ext" />
      <line x1={x2} y1={y - 6} x2={x2} y2={y + 6} className="ext" />
      <line x1={x1} y1={y} x2={x2} y2={y} markerStart="url(#sec-arrow)" markerEnd="url(#sec-arrow)" />
      <text x={(x1 + x2) / 2} y={y + 18} textAnchor="middle" className="dim-text">
        {label}
      </text>
    </g>
  );
}

/** Schematic hem cross-section built from the selected location's values. */
export function SectionSchematic({ loc }: { loc: DoorLocation }) {
  const result = evaluate(loc);
  const sec = loc.section;
  const defs = (
    <defs>
      <marker id="sec-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="currentColor" />
      </marker>
    </defs>
  );

  if (!sec) {
    return (
      <svg viewBox="0 0 460 230" className="section-svg" role="img" aria-label={`Cross-section at location ${loc.id}: geometry incomplete, cannot be evaluated.`}>
        {defs}
        <path d={`M440 ${Y_BOT} L${XL} ${Y_BOT} L${XL} ${Y_TOP}`} className="sec-outer" />
        <path d={`M${FLANGE_START} ${Y_MID} L250 ${Y_MID}`} className="sec-inner sec-missing" />
        <text x={FLANGE_START + 60} y={Y_MID - 22} className="dim-text sec-missing-text">
          flange tip not found in sample section
        </text>
        <text x="230" y="190" textAnchor="middle" className="dim-note">
          No contact width or overlap can be measured here
        </text>
      </svg>
    );
  }

  const contactEnd = FLANGE_START + sec.contactWidth * S;
  const overlapEnd = XL + sec.hemOverlap * S;
  const contactStatus = result.contact?.status;
  const overlapStatus = result.overlap?.status;

  return (
    <svg
      viewBox="0 0 460 230"
      className="section-svg"
      role="img"
      aria-label={`Hem cross-section at location ${loc.id}, ${loc.name}. Contact width ${sec.contactWidth} millimetres.${
        result.overlap ? ` Hem overlap ${sec.hemOverlap} millimetres.` : ' Hem overlap is not checked here because this is not a profile-change location.'
      }`}
    >
      {defs}
      {/* outer panel: skin that folds around the inner flange and returns as the hem */}
      <path d={`M440 ${Y_BOT} L${XL} ${Y_BOT} L${XL} ${Y_TOP} L${overlapEnd} ${Y_TOP}`} className="sec-outer" />
      {/* inner panel flange, then it bends away from the outer skin */}
      <path d={`M${FLANGE_START} ${Y_MID} L${contactEnd} ${Y_MID} L${contactEnd + 40} ${Y_MID - 44}`} className="sec-inner" />

      {/* contact zone on the interface between inner flange and outer skin */}
      <line x1={FLANGE_START} y1={Y_MID + 4} x2={contactEnd} y2={Y_MID + 4} className={`zone zone-contact zone-${contactStatus}`} />
      {/* hem return length along the top of the folded outer panel */}
      {result.overlap && (
        <line x1={XL} y1={Y_TOP - 6} x2={overlapEnd} y2={Y_TOP - 6} className={`zone zone-overlap zone-${overlapStatus}`} />
      )}

      <text x="445" y={Y_BOT + 18} textAnchor="end" className="dim-note">
        outer panel
      </text>
      <text x={contactEnd + 46} y={Y_MID - 48} className="dim-note">
        inner panel
      </text>

      {result.overlap && (
        <Dim x1={XL} x2={overlapEnd} y={Y_TOP - 28} label={`Hem overlap ${sec.hemOverlap.toFixed(1)}`} cls={`dim-${overlapStatus}`} />
      )}
      <Dim x1={FLANGE_START} x2={contactEnd} y={Y_BOT + 40} label={`Contact width ${sec.contactWidth.toFixed(1)}`} cls={`dim-${contactStatus}`} />

      {!result.overlap && (
        <text x="230" y="30" textAnchor="middle" className="dim-note">
          Overlap not checked: no profile change at this location
        </text>
      )}
      <text x="230" y="214" textAnchor="middle" className="dim-note">
        Schematic, not to scale · dimensions in mm · demo tolerance: contact {DEMO_TOLERANCES.contactWidth.min}–
        {DEMO_TOLERANCES.contactWidth.max}
        {result.overlap ? `, overlap ≥ ${DEMO_TOLERANCES.hemOverlapMin}` : ''}
      </text>
    </svg>
  );
}
