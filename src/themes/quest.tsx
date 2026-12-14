import '@fontsource/alegreya/latin-500.css';
import '@fontsource/cinzel/latin-700.css';
import '@fontsource/cinzel/latin-900.css';
import type { CSSProperties } from 'react';
import type { Theme } from './types';
import './quest.css';

const icon = (path: string, weight = 2) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

const vars = (values: Record<string, string>) => values as CSSProperties;

// Embers: position across the screen (%), size (px), rise time (s), sideways drift (px).
const EMBERS = [
  [5, 3, 11, 30], [13, 2, 15, -20], [22, 4, 13, 18], [31, 2, 17, 40], [40, 3, 12, -34],
  [49, 2, 16, 22], [58, 4, 14, -18], [66, 2, 11, 28], [74, 3, 18, -40], [83, 2, 13, 16],
  [91, 4, 15, -26], [97, 2, 12, -12],
];

// Motes thrown from a finished quest: start (% across), then travel (px).
const MOTES = [
  [8, -18, -44], [18, 8, -58], [28, -10, -36], [38, 14, -52], [50, -4, -64],
  [60, 12, -40], [70, -14, -56], [80, 6, -34], [90, 18, -48],
];

function CompleteEffect() {
  return (
    <span className="triumph" aria-hidden="true">
      <span className="gleam" />
      {MOTES.map(([left, x, y], i) => (
        <span key={i} className="mote"
          style={vars({ left: `${left}%`, '--x': `${x}px`, '--y': `${y}px` })} />
      ))}
      <span className="banner">Quest Complete</span>
    </span>
  );
}

function Effects() {
  return (
    <div className="realm" aria-hidden="true">
      <span className="torch left" />
      <span className="torch right" />
      <svg className="sigil" viewBox="-100 -100 200 200" fill="none" stroke="currentColor">
        <circle r="96" strokeWidth="1" />
        <circle r="86" strokeWidth="5" strokeDasharray="2 7 9 7" />
        <circle r="74" strokeWidth="1" />
        <path d="M-52-52H52V52H-52zM0-74L74 0 0 74-74 0z" strokeWidth="1" />
        <circle r="30" strokeWidth="1" />
      </svg>
      {EMBERS.map(([left, size, time, drift], i) => (
        <span key={left} className="ember"
          style={vars({
            left: `${left}%`, width: `${size}px`, height: `${size}px`, '--drift': `${drift}px`,
            animationDuration: `${time}s`, animationDelay: `${i * -1.7}s`,
          })} />
      ))}
    </div>
  );
}

export const quest: Theme = {
  id: 'quest',
  name: 'quest',
  swatch: ['#2a1c12', '#d9ae52'],
  themeColor: '#0e0c14',
  completeMs: 2000,
  icons: {
    tag: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    tagged: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    filter: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    filtered: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    moveDown: icon('M6 6l6 6 6-6M6 13l6 6 6-6', 3),
    bookmark: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    bookmarked: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    add: icon('M12 4v16M4 12h16', 3.5),
    remove: icon('M6 6l12 12M18 6L6 18', 3),
    // A quill.
    edit: icon('M4 20c2-8 8-15 16-16-1 8-6 13-13 13M4 20l9-10'),
    back: icon('M20 12H5M11 5l-7 7 7 7', 2.5),
    copy: icon('M9 9h11v11H9zM5 15H4V4h11v1'),
    copied: icon('M5 12.5l4.5 4.5L19 7'),
    help: icon('M8 8a4 4 0 1 1 6 3.5c-1.5.9-2 1.5-2 3M12 19v.5', 3),
    // A shield.
    style: icon('M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 3v18'),
  },
  CompleteEffect,
  Effects,
};
