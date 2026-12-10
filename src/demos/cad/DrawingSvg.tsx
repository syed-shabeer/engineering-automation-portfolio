import { DRAWING } from './logic';
import type { PlateParams } from './logic';

const S = 4; // px per mm
const OX = 60;
const OY = 40;
const W = DRAWING.length * S;
const H = DRAWING.width * S;

const x = (mm: number) => OX + mm * S;
// Drawing Y points up from the bottom edge; SVG Y points down.
const y = (mm: number) => OY + H - mm * S;

/** Original sample drawing. Dashed overlay shows where the model's hole 2 actually is when it differs. */
export function DrawingSvg({ model }: { model: PlateParams }) {
  const r = (DRAWING.holeDiameter / 2) * S;
  const mismatch = model.hole2X !== DRAWING.hole2X;
  const dimY = y(DRAWING.width) - 18;

  return (
    <svg
      viewBox="0 0 520 330"
      role="img"
      aria-labelledby="drawing-title drawing-desc"
      className="drawing-svg"
    >
      <title id="drawing-title">Sample drawing: plate with two holes</title>
      <desc id="drawing-desc">
        A 100 by 60 millimetre plate, 10 millimetres thick, with two 10 millimetre diameter holes. Hole 1 is 20
        millimetres from the left edge and hole 2 is 60 millimetres from hole 1, both 30 millimetres from the
        bottom edge.
        {mismatch
          ? ' The current model places hole 2 only 50 millimetres from hole 1, shown as a dashed circle.'
          : ' The current model matches these dimensions.'}
      </desc>

      <rect x={x(0)} y={y(DRAWING.width)} width={W} height={H} className="dw-outline" />
      <circle cx={x(DRAWING.hole1X)} cy={y(DRAWING.holeY)} r={r} className="dw-hole" />
      <circle cx={x(DRAWING.hole2X)} cy={y(DRAWING.holeY)} r={r} className="dw-hole" />

      {/* centre lines */}
      <g className="dw-centre">
        <line x1={x(DRAWING.hole1X) - r - 6} y1={y(DRAWING.holeY)} x2={x(DRAWING.hole2X) + r + 6} y2={y(DRAWING.holeY)} />
        <line x1={x(DRAWING.hole1X)} y1={y(DRAWING.holeY) - r - 6} x2={x(DRAWING.hole1X)} y2={y(DRAWING.holeY) + r + 6} />
        <line x1={x(DRAWING.hole2X)} y1={y(DRAWING.holeY) - r - 6} x2={x(DRAWING.hole2X)} y2={y(DRAWING.holeY) + r + 6} />
      </g>

      {mismatch && (
        <g className="dw-model-hole">
          <circle cx={x(model.hole2X)} cy={y(model.holeY)} r={r} />
          <text x={x(model.hole2X)} y={y(model.holeY) + r + 16} textAnchor="middle">
            model
          </text>
        </g>
      )}

      {/* hole spacing dimension (the one that changes between revisions) */}
      <g className={mismatch ? 'dim dim-bad' : 'dim dim-ok'}>
        <line x1={x(DRAWING.hole1X)} y1={y(DRAWING.holeY) - r - 4} x2={x(DRAWING.hole1X)} y2={dimY - 4} className="ext" />
        <line x1={x(DRAWING.hole2X)} y1={y(DRAWING.holeY) - r - 4} x2={x(DRAWING.hole2X)} y2={dimY - 4} className="ext" />
        <line x1={x(DRAWING.hole1X)} y1={dimY} x2={x(DRAWING.hole2X)} y2={dimY} markerStart="url(#arrow)" markerEnd="url(#arrow)" />
        <rect x={x(50) - 52} y={dimY - 22} width={104} height={mismatch ? 20 : 18} rx={3} className="dim-label-bg" />
        <text x={x(50)} y={dimY - 8} textAnchor="middle" className="dim-text">
          {mismatch ? '60 (model: 50)' : '60'}
        </text>
      </g>

      {/* other dimensions */}
      <g className="dim">
        <line x1={x(0)} y1={y(0) + 22} x2={x(DRAWING.length)} y2={y(0) + 22} markerStart="url(#arrow)" markerEnd="url(#arrow)" />
        <line x1={x(0)} y1={y(0) + 4} x2={x(0)} y2={y(0) + 26} className="ext" />
        <line x1={x(DRAWING.length)} y1={y(0) + 4} x2={x(DRAWING.length)} y2={y(0) + 26} className="ext" />
        <text x={x(50)} y={y(0) + 40} textAnchor="middle" className="dim-text">
          100
        </text>

        <line x1={x(DRAWING.length) + 24} y1={y(0)} x2={x(DRAWING.length) + 24} y2={y(DRAWING.width)} markerStart="url(#arrow)" markerEnd="url(#arrow)" />
        <line x1={x(DRAWING.length) + 4} y1={y(0)} x2={x(DRAWING.length) + 28} y2={y(0)} className="ext" />
        <line x1={x(DRAWING.length) + 4} y1={y(DRAWING.width)} x2={x(DRAWING.length) + 28} y2={y(DRAWING.width)} className="ext" />
        <text x={x(DRAWING.length) + 40} y={y(30) + 4} textAnchor="middle" className="dim-text">
          60
        </text>

        <line x1={x(0)} y1={y(DRAWING.holeY) + r + 14} x2={x(DRAWING.hole1X)} y2={y(DRAWING.holeY) + r + 14} markerStart="url(#arrow)" markerEnd="url(#arrow)" />
        <text x={x(10)} y={y(DRAWING.holeY) + r + 30} textAnchor="middle" className="dim-text">
          20
        </text>

        <text x={x(DRAWING.hole1X) + r + 10} y={y(DRAWING.holeY) - r - 4} className="dim-text">
          2× Ø10
        </text>
        <text x={OX} y={OY - 18} className="dim-note">
          Thickness 10 · All dimensions in mm
        </text>
      </g>

      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="currentColor" />
        </marker>
      </defs>
    </svg>
  );
}
