export interface Project {
  slug: string;
  path: string;
  title: string;
  short: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    slug: 'rfq-comparison',
    path: '/rfq-comparison',
    title: 'RFQ Comparison Tool',
    short:
      'Checks supplier quotations against RFQ requirements and links every finding to the quoted text behind it.',
    tags: ['Document review', 'Requirements check'],
  },
  {
    slug: 'cad-pilot',
    path: '/cad-pilot',
    title: 'CAD Pilot',
    short:
      'Shows how a dimensioned drawing becomes a feature plan and a reviewable CAD model, with each dimension checked against the drawing.',
    tags: ['Drawing to model', '3D review'],
  },
  {
    slug: 'dtm-door-review',
    path: '/dtm-door-review',
    title: 'DTM App for Door Design Reviews',
    short:
      'Measures hem cross-sections at selected door locations and separates contact width from hem overlap for design review.',
    tags: ['Design review', 'Cross-sections'],
  },
  {
    slug: 'email-archive',
    path: '/email-archive',
    title: 'Outlook Email Archive',
    short:
      'A searchable archive of engineering correspondence: search by keyword, filter by sender and open a message.',
    tags: ['Search', 'Knowledge retention'],
  },
];

export const GITHUB_URL = 'https://github.com/syed-shabeer';
