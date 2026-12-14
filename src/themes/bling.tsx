import '@fontsource/oswald/latin-500.css';
import '@fontsource/playfair-display/latin-900.css';
import type { CSSProperties } from 'react';
import type { Theme } from './types';
import './bling.css';

const icon = (path: string, weight = 2.5) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

const vars = (values: Record<string, string>) => values as CSSProperties;

// Loot in left-to-right order: kind, start (% across), travel (px), spin (deg).
const LOOT = [
  ['bill', 5, -18, -40, -200], ['ice', 13, -8, 36, 90], ['bill', 22, -10, 42, 150],
  ['ice', 31, 6, -44, -90], ['bill', 40, -6, -50, -120], ['ice', 49, 8, 40, 90],
  ['bill', 58, 8, 46, 220], ['ice', 67, -6, -42, -90], ['bill', 76, 10, -46, 170],
  ['ice', 85, 6, 38, 90], ['bill', 94, 18, 30, -180],
] as const;

// How long the light takes to cross a row; each piece appears as it passes.
const SWEEP_MS = 550;
const delayFor = (left: number) => Math.round(((left + 20) / 140) * SWEEP_MS);

// Glints in the background: across (%), down (%), size (px).
const GLINTS = [
  [8, 14, 14], [88, 9, 20], [70, 31, 10], [16, 47, 18], [93, 55, 12], [42, 66, 10],
  [78, 76, 22], [9, 82, 12], [55, 90, 16], [30, 24, 9],
];

function CompleteEffect() {
  return (
    <span className="payday" aria-hidden="true">
      <span className="shine" style={vars({ '--sweep': `${SWEEP_MS}ms` })} />
      {LOOT.map(([kind, left, x, y, spin]) => (
        <span key={left} className={kind}
          style={vars({
            left: `${left}%`, '--x': `${x}px`, '--y': `${y}px`, '--spin': `${spin}deg`,
            animationDelay: `${delayFor(left)}ms`,
          })}>
          {kind === 'bill' && '$'}
        </span>
      ))}
    </span>
  );
}

function Effects() {
  return (
    <div className="vault" aria-hidden="true">
      <span className="spot gold" />
      <span className="spot violet" />
      {GLINTS.map(([left, top, size], i) => (
        <span key={left} className="glint"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${i * -0.7}s` }} />
      ))}
    </div>
  );
}

export const bling: Theme = {
  id: 'bling',
  name: 'bling',
  swatch: ['#140d1c', '#f5c542'],
  themeColor: '#0c0810',
  completeMs: 1150,
  icons: {
    tag: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500'),
    tagged: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500'),
    filter: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    filtered: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    moveDown: icon('M6 6l6 6 6-6M6 13l6 6 6-6', 3),
    bookmark: icon('M6 4h12v17l-6-5-6 5z'),
    bookmarked: icon('M6 4h12v17l-6-5-6 5z'),
    add: icon('M12 5v14M5 12h14', 4),
    remove: icon('M6 6l12 12M18 6L6 18', 3),
    edit: icon('M4 20v-4L16 4l4 4L8 20zM14 6l4 4'),
    back: icon('M20 12H5M11 6l-6 6 6 6', 3),
    copy: icon('M9 9h11v11H9zM5 15H4V4h11v1'),
    copied: icon('M5 12.5l4.5 4.5L19 7', 3),
    help: icon('M8 8a4 4 0 1 1 6 3.5c-1.5.9-2 1.5-2 3M12 19v.5', 3),
    // A crown.
    style: icon('M4 18L3 7l5 4 4-7 4 7 5-4-1 11z', 2),
  },
  CompleteEffect,
  Effects,
};
