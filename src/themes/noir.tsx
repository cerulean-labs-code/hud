import '@fontsource/limelight/latin-400.css';
import '@fontsource/special-elite/latin-400.css';
import type { CSSProperties } from 'react';
import type { Theme } from './types';
import './noir.css';

const icon = (path: string, weight = 2) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

const vars = (values: Record<string, string>) => values as CSSProperties;

// Ink thrown off by the stamp: travel (px) and size (px).
const SPLATS = [
  [-84, -22, 5], [-70, 26, 3], [-40, -34, 4], [-12, 34, 6], [18, -36, 3], [44, 28, 4], [62, -16, 5],
];

function CompleteEffect() {
  return (
    <span className="verdict" aria-hidden="true">
      {SPLATS.map(([x, y, size]) => (
        <span key={x} className="splat"
          style={vars({ width: `${size}px`, height: `${size}px`, '--x': `${x}px`, '--y': `${y}px` })} />
      ))}
      <span className="stamp">Case Closed</span>
    </span>
  );
}

function Effects() {
  return (
    <div className="office" aria-hidden="true">
      <span className="blinds" />
      <span className="lightning" />
      <span className="vignette" />
    </div>
  );
}

export const noir: Theme = {
  id: 'noir',
  name: 'noir',
  swatch: ['#e6dabd', '#a32420'],
  themeColor: '#11100f',
  completeMs: 1000,
  icons: {
    tag: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500'),
    tagged: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500'),
    filter: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    filtered: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    moveDown: icon('M6 6l6 6 6-6M6 13l6 6 6-6', 2.5),
    bookmark: icon('M6 4h12v17l-6-5-6 5z'),
    bookmarked: icon('M6 4h12v17l-6-5-6 5z'),
    add: icon('M12 5v14M5 12h14', 3),
    remove: icon('M6 6l12 12M18 6L6 18', 2.5),
    edit: icon('M4 20v-4L16 4l4 4L8 20zM14 6l4 4'),
    back: icon('M20 12H5M11 6l-6 6 6 6'),
    copy: icon('M9 9h11v11H9zM5 15H4V4h11v1'),
    copied: icon('M5 12.5l4.5 4.5L19 7'),
    help: icon('M8 8a4 4 0 1 1 6 3.5c-1.5.9-2 1.5-2 3M12 19v.5', 2.5),
    // A fedora: pinched crown, band and brim.
    style: icon('M6 15l1.5-8C8 5 9.5 4.5 12 6.5 14.5 4.5 16 5 16.5 7L18 15M6.5 12.5q5.5 1.5 11 0M2 14q3 4 10 4t10-4'),
  },
  CompleteEffect,
  Effects,
};
