import type { Theme } from './types';
import './plain.css';

const icon = (path: string, weight = 2) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

export const plain: Theme = {
  id: 'plain',
  themeColor: '#f4f5f7',
  icons: {
    toLibrary: icon('M12 5v14M6 13l6 6 6-6', 3.5),
    fromLibrary: icon('M12 19V5M6 11l6-6 6 6', 3.5),
    remove: icon('M6 6l12 12M18 6L6 18', 3.5),
    add: icon('M12 5v14M5 12h14', 3.5),
    edit: icon('M4 20v-4L16 4l4 4L8 20zM14 6l4 4'),
    back: icon('M20 12H5M11 6l-6 6 6 6'),
  },
};
