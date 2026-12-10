export interface Message {
  id: string;
  from: string;
  /** Reserved example.invalid address, not a real mailbox. */
  fromAddress: string;
  to: string;
  date: string;
  subject: string;
  body: string[];
}

export const LAST_BACKUP = '2026-03-14T18:30:00Z';

export const messages: Message[] = [
  {
    id: 'm1',
    from: 'Priya Raman',
    fromAddress: 'priya.raman@example.invalid',
    to: 'Design review group',
    date: '2026-02-03T09:12:00Z',
    subject: 'Door hem review: agenda and measurement locations',
    body: [
      'Hello all,',
      'For Thursday, please bring the sample section sketches for the six hem locations on the schematic door. We will review contact width first, then overlap at the profile-change locations only.',
      'Please flag any location where the section geometry is incomplete so we can mark it as not evaluable instead of guessing.',
      'Priya',
    ],
  },
  {
    id: 'm2',
    from: 'Marcus Lindqvist',
    fromAddress: 'marcus.lindqvist@example.invalid',
    to: 'Sourcing team',
    date: '2026-02-10T14:45:00Z',
    subject: 'RFQ-DEMO-001 supplier clarification: cycle time basis',
    body: [
      'Team,',
      'Supplier B quoted 48 s per part on a two-station transfer die. Before we compare against the requirement, can we confirm both suppliers quoted on the same basis (including part transfer)?',
      'I have asked both for written confirmation and will attach the replies to this thread.',
      'Marcus',
    ],
  },
  {
    id: 'm3',
    from: 'Aiko Tanabe',
    fromAddress: 'aiko.tanabe@example.invalid',
    to: 'Layout working group',
    date: '2026-02-17T11:05:00Z',
    subject: 'Conveyor layout revision B: clearance check',
    body: [
      'Hi,',
      'Revision B moves the sealer booth entrance 600 mm downstream. The digital model shows adequate walkway clearance, but I would like a second pair of eyes before we publish the drawing.',
      'The model file is on the shared project drive under the layout folder.',
      'Aiko',
    ],
  },
  {
    id: 'm4',
    from: 'Priya Raman',
    fromAddress: 'priya.raman@example.invalid',
    to: 'Design review group',
    date: '2026-02-24T08:30:00Z',
    subject: 'Minutes: hem review, action items',
    body: [
      'Thanks everyone for attending. Actions from the review:',
      '1. Rebuild the section at the rear lower corner with the full flange tip.',
      '2. Re-measure hem overlap at both profile-change locations.',
      '3. Update the review checklist to separate contact width from hem overlap.',
      'Priya',
    ],
  },
  {
    id: 'm5',
    from: 'Marcus Lindqvist',
    fromAddress: 'marcus.lindqvist@example.invalid',
    to: 'Sourcing team',
    date: '2026-03-02T16:20:00Z',
    subject: 'Tooling lead time comparison: weeks to first-off',
    body: [
      'Quick summary of the lead-time answers received so far: one supplier quotes 18 weeks and the other 12 weeks from purchase order to first-off samples.',
      'Both numbers need to be compared with the programme requirement before the next sourcing meeting.',
      'Marcus',
    ],
  },
  {
    id: 'm6',
    from: 'Aiko Tanabe',
    fromAddress: 'aiko.tanabe@example.invalid',
    to: 'Layout working group',
    date: '2026-03-09T10:00:00Z',
    subject: 'Plate bracket drawing: hole spacing question',
    body: [
      'Hello,',
      'While checking the CAD model of the plate bracket I noticed the hole spacing differs from the drawing. The drawing calls for 60 mm centre to centre, but the model measures 50 mm.',
      'I have corrected the model and saved it as the next revision. Please re-check before release.',
      'Aiko',
    ],
  },
  {
    id: 'm7',
    from: 'Dana Okafor',
    fromAddress: 'dana.okafor@example.invalid',
    to: 'Engineering distribution list',
    date: '2026-03-12T13:15:00Z',
    subject: 'Reminder: archive your project correspondence',
    body: [
      'Hi everyone,',
      'A reminder to keep project correspondence in the shared archive so decisions and supplier clarifications stay searchable after people change roles.',
      'Dana',
    ],
  },
];

export const senders = Array.from(new Map(messages.map((m) => [m.fromAddress, m.from])).entries())
  .map(([address, name]) => ({ address, name }))
  .sort((a, b) => a.name.localeCompare(b.name));
