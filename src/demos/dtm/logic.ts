import type { Status } from '../../components/common';

/** Illustrative demo tolerances. Not taken from any real specification. */
export const DEMO_TOLERANCES = {
  contactWidth: { min: 6.0, max: 10.0 },
  hemOverlapMin: 4.0,
};

export interface DoorLocation {
  id: string;
  name: string;
  /** Marker position on the schematic, as a percentage of its width/height. */
  pos: { x: number; y: number };
  profileChange: boolean;
  /** Section measurements in mm. Null when the sample section could not be reconstructed. */
  section: { contactWidth: number; hemOverlap: number } | null;
  /** Why the geometry cannot be evaluated (only when `section` is null). */
  unavailableReason?: string;
}

export const locations: DoorLocation[] = [
  {
    id: 'A',
    name: 'Upper edge, front',
    pos: { x: 24, y: 17 },
    profileChange: false,
    section: { contactWidth: 8.2, hemOverlap: 5.1 },
  },
  {
    id: 'B',
    name: 'Upper edge, centre',
    pos: { x: 50, y: 14 },
    profileChange: false,
    section: { contactWidth: 7.5, hemOverlap: 5.0 },
  },
  {
    id: 'C',
    name: 'Rear upper corner',
    pos: { x: 84, y: 18 },
    profileChange: true,
    section: { contactWidth: 6.4, hemOverlap: 3.1 },
  },
  {
    id: 'D',
    name: 'Rear edge, centre',
    pos: { x: 89, y: 54 },
    profileChange: false,
    section: { contactWidth: 5.2, hemOverlap: 4.8 },
  },
  {
    id: 'E',
    name: 'Rear lower corner',
    pos: { x: 89, y: 83 },
    profileChange: true,
    section: { contactWidth: 9.1, hemOverlap: 5.6 },
  },
  {
    id: 'F',
    name: 'Bottom edge, centre',
    pos: { x: 50, y: 87 },
    profileChange: false,
    section: null,
    unavailableReason:
      'The sample section for this location is incomplete: the inner-panel flange tip is missing, so no contact width or overlap can be measured.',
  },
];

const round2 = (n: number) => Math.round(n * 100) / 100;

export function checkContactWidth(width: number): Status {
  const { min, max } = DEMO_TOLERANCES.contactWidth;
  const w = round2(width);
  return w >= min && w <= max ? 'pass' : 'fail';
}

export function checkOverlap(overlap: number): Status {
  return round2(overlap) >= DEMO_TOLERANCES.hemOverlapMin ? 'pass' : 'fail';
}

export interface LocationResult {
  contact: { value: number; status: Status } | null;
  /** Null unless the location is marked as a profile change (and geometry is available). */
  overlap: { value: number; status: Status } | null;
  overall: Status;
}

export function evaluate(loc: DoorLocation): LocationResult {
  if (!loc.section) return { contact: null, overlap: null, overall: 'not-evaluable' };
  const contact = { value: loc.section.contactWidth, status: checkContactWidth(loc.section.contactWidth) };
  const overlap = loc.profileChange
    ? { value: loc.section.hemOverlap, status: checkOverlap(loc.section.hemOverlap) }
    : null;
  const failed = contact.status === 'fail' || overlap?.status === 'fail';
  return { contact, overlap, overall: failed ? 'fail' : 'pass' };
}
