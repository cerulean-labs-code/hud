import '@fontsource/orbitron/latin-800.css';
import '@fontsource/rajdhani/latin-500.css';
import '@fontsource/rajdhani/latin-700.css';
import type { CSSProperties } from 'react';
import type { Theme } from './types';
import './cyberpunk.css';

const icon = (path: string, weight = 2) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
    <path d={path} />
  </svg>
);

const vars = (values: Record<string, string>) => values as CSSProperties;

// Where each spark starts (% across the row) and how far it flies (px).
const SPARKS = [
  [6, -14, -38], [14, 10, 34], [23, -22, 30], [31, 6, -46], [40, -8, 42], [48, 18, -34],
  [55, -16, -30], [63, 12, 40], [70, 24, -44], [78, -6, 32], [86, 20, -28], [94, 16, 26],
];

function CompleteEffect() {
  return (
    <span className="burst" aria-hidden="true">
      <span className="beam" />
      <span className="shockwave" />
      {SPARKS.map(([left, x, y], i) => (
        <span key={i} className="spark"
          style={vars({ left: `${left}%`, '--x': `${x}px`, '--y': `${y}px` })} />
      ))}
      <span className="stamp">Complete</span>
    </span>
  );
}

function Effects() {
  return (
    <div className="backdrop" aria-hidden="true">
      {/* First, so the moving layers are drawn over the scanlines, not striped by them. */}
      <span className="scanlines" />
      <div className="horizon"><div className="grid" /></div>
      {[8, 27, 52, 71, 90].map((left, i) => (
        <span key={left} className="stream"
          style={{ left: `${left}%`, animationDelay: `${i * -2.3}s`, animationDuration: `${7 + i}s` }} />
      ))}
      <span className="scan" />
    </div>
  );
}

export const cyberpunk: Theme = {
  id: 'cyberpunk',
  name: 'cyber',
  swatch: ['#03060c', '#19c8ff'],
  themeColor: '#03060c',
  completeMs: 1600,
  icons: {
    tag: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    tagged: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    filter: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    filtered: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    moveDown: icon('M6 6l6 6 6-6M6 13l6 6 6-6', 3.5),
    bookmark: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    bookmarked: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    remove: icon('M5 5l14 14M19 5L5 19', 3.5),
    add: icon('M12 5v14M5 12h14', 3.5),
    edit: icon('M4 20v-4L16 4l4 4L8 20zM14 6l4 4'),
    style: icon('M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.500 1.500-2.500h3a3 3 0 0 0 3-3C21 7.500 17 3 12 3zM7.500 11v.5M11 7.500v.5M16 8.500v.5'),
    back: icon('M20 12H5M11 6l-6 6 6 6'),
    copy: icon('M9 9h11v11H9zM5 15H4V4h11v1'),
    copied: icon('M5 12.5l4.5 4.5L19 7'),
    help: icon('M8 8a4 4 0 1 1 6 3.5c-1.5.9-2 1.5-2 3M12 19v.5'),
  },
  CompleteEffect,
  Effects,
};
