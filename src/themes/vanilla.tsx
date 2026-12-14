import type { Theme } from './types';
import './vanilla.css';

const icon = (path: string, weight = 2) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

export const vanilla: Theme = {
  id: 'vanilla',
  name: 'vanilla',
  swatch: ['#ffffff', '#8f8f8f'],
  themeColor: '#e8e8e8',
  completeMs: 300,
  icons: {
    tag: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    tagged: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    filter: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    filtered: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    moveDown: icon('M12 5v14M6 13l6 6 6-6', 3.5),
    bookmark: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    bookmarked: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    remove: icon('M6 6l12 12M18 6L6 18', 3.5),
    add: icon('M12 5v14M5 12h14', 3.5),
    edit: icon('M4 20v-4L16 4l4 4L8 20zM14 6l4 4'),
    style: icon('M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.500 1.500-2.500h3a3 3 0 0 0 3-3C21 7.500 17 3 12 3zM7.500 11v.5M11 7.500v.5M16 8.500v.5'),
    back: icon('M20 12H5M11 6l-6 6 6 6'),
    copy: icon('M9 9h11v11H9zM5 15H4V4h11v1'),
    copied: icon('M5 12.5l4.5 4.5L19 7'),
    help: icon('M8 8a4 4 0 1 1 6 3.5c-1.5.9-2 1.5-2 3M12 19v.5'),
  },
};

/** The same design with a black palette; see vanilla.css. */
export const dark: Theme = {
  ...vanilla,
  id: 'dark',
  name: 'dark',
  themeColor: '#000000',
  swatch: ['#000000', '#8f8f8f'],
};
