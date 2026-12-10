import type { Status } from '../../components/common';

/** Original sample part: a flat plate with two through-holes. All values in mm. */
export interface PlateParams {
  length: number;
  width: number;
  thickness: number;
  holeDiameter: number;
  /** Centre of hole 1 measured from the left edge. */
  hole1X: number;
  /** Centre of hole 2 measured from the left edge. */
  hole2X: number;
  /** Both hole centres sit at this distance from the bottom edge. */
  holeY: number;
}

export const DRAWING: PlateParams = {
  length: 100,
  width: 60,
  thickness: 10,
  holeDiameter: 10,
  hole1X: 20,
  hole2X: 80,
  holeY: 30,
};

export interface Revision {
  id: 'rev-a' | 'rev-b';
  name: string;
  summary: string;
  model: PlateParams;
}

export const revisions: Revision[] = [
  {
    id: 'rev-a',
    name: 'Revision A',
    summary: 'Second hole placed 10 mm too close to the first.',
    model: { ...DRAWING, hole2X: 70 },
  },
  {
    id: 'rev-b',
    name: 'Revision B',
    summary: 'Hole spacing corrected to match the drawing.',
    model: { ...DRAWING },
  },
];

export type DimensionKey = 'length' | 'width' | 'thickness' | 'holeDiameter' | 'edgeDistance' | 'holeSpacing';

export interface DimensionCheck {
  key: DimensionKey;
  label: string;
  drawing: number;
  model: number;
  status: Status;
}

export const holeSpacing = (p: PlateParams): number => Math.abs(p.hole2X - p.hole1X);

const TOLERANCE = 0.01;

export function checkDimensions(model: PlateParams, drawing: PlateParams = DRAWING): DimensionCheck[] {
  const rows: Array<[DimensionKey, string, number, number]> = [
    ['length', 'Plate length', drawing.length, model.length],
    ['width', 'Plate width', drawing.width, model.width],
    ['thickness', 'Plate thickness', drawing.thickness, model.thickness],
    ['holeDiameter', 'Hole diameter (both)', drawing.holeDiameter, model.holeDiameter],
    ['edgeDistance', 'Hole 1 from left edge', drawing.hole1X, model.hole1X],
    ['holeSpacing', 'Hole spacing (centre to centre)', holeSpacing(drawing), holeSpacing(model)],
  ];
  return rows.map(([key, label, d, m]) => ({
    key,
    label,
    drawing: d,
    model: m,
    status: Math.abs(d - m) <= TOLERANCE ? 'pass' : 'fail',
  }));
}

export interface PlanStep {
  id: string;
  text: string;
  /** Dimension this step depends on, used to highlight a changed step. */
  dimension?: DimensionKey;
}

export function featurePlan(p: PlateParams): PlanStep[] {
  return [
    { id: 'sketch', text: `Sketch a ${p.length} × ${p.width} mm rectangle on the top plane.`, dimension: 'length' },
    { id: 'extrude', text: `Extrude the sketch ${p.thickness} mm to form the plate.`, dimension: 'thickness' },
    {
      id: 'hole1',
      text: `Cut hole 1: Ø${p.holeDiameter} mm through, centre ${p.hole1X} mm from the left edge, ${p.holeY} mm from the bottom edge.`,
      dimension: 'edgeDistance',
    },
    {
      id: 'hole2',
      text: `Cut hole 2: Ø${p.holeDiameter} mm through, centre ${holeSpacing(p)} mm from hole 1 on the same centreline.`,
      dimension: 'holeSpacing',
    },
  ];
}
