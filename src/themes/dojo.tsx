import '@fontsource/kaushan-script/latin-400.css';
import '@fontsource/shippori-mincho/latin-600.css';
import type { CSSProperties } from 'react';
import type { Theme } from './types';
import './dojo.css';

const icon = (path: string, weight = 2) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

const vars = (values: Record<string, string>) => values as CSSProperties;

// Ink drops: travel (px) and size (px).
const DROPS = [
  [-96, -26, 6], [-66, 30, 4], [-30, -38, 5], [8, 36, 7], [34, -32, 4], [66, 26, 5], [92, -14, 3],
];

// Falling blossoms: position across (%), size (px), fall time (s), sideways drift (px).
const PETALS = [
  [6, 11, 13, 60], [19, 8, 17, -30], [34, 13, 15, 80], [48, 9, 19, 30], [61, 12, 14, -50],
  [73, 8, 18, 50], [85, 11, 16, -70], [95, 9, 12, -40],
];

function CompleteEffect() {
  return (
    <span className="kata" aria-hidden="true">
      <span className="slash" />
      {DROPS.map(([x, y, size]) => (
        <span key={x} className="drop"
          style={vars({ width: `${size}px`, height: `${size}px`, '--x': `${x}px`, '--y': `${y}px` })} />
      ))}
      {/* An ensō: a circle drawn in one stroke. */}
      <svg className="enso" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M27 6C17 1 5 8 5 20s10 18 19 15 13-12 11-21" pathLength="1" />
      </svg>
    </span>
  );
}

function Effects() {
  return (
    <div className="garden" aria-hidden="true">
      <span className="sun" />
      <svg className="mountains" viewBox="0 0 400 180" preserveAspectRatio="none" fill="#2b2a27">
        <path opacity=".1" d="M0 110L48 66 78 88 138 28l52 66 34-24 62 58 46-52 68 56v48H0z" />
        <path opacity=".16" d="M0 150q40-52 78-44t66 30q34-40 72-42t82 46q46-30 102-12v52H0z" />
        <path opacity=".28" d="M0 172q70-30 130-14t108-2 162-6v30H0z" />
      </svg>
      {PETALS.map(([left, size, time, drift], i) => (
        <span key={left} className="petal"
          style={vars({
            left: `${left}%`, width: `${size}px`, height: `${size}px`, '--drift': `${drift}px`,
            animationDuration: `${time}s`, animationDelay: `${i * -2.3}s`,
          })} />
      ))}
    </div>
  );
}

export const dojo: Theme = {
  id: 'dojo',
  name: 'dojo',
  swatch: ['#f2ebda', '#b8362a'],
  themeColor: '#f2ebda',
  completeMs: 1000,
  icons: {
    tag: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    tagged: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500', 2.5),
    filter: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    filtered: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z'),
    moveDown: icon('M6 6l6 6 6-6M6 13l6 6 6-6', 2.5),
    bookmark: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    bookmarked: icon('M6 4h12v17l-6-5-6 5z', 2.5),
    add: icon('M12 5v14M5 12h14', 3),
    remove: icon('M6 6l12 12M18 6L6 18', 2.5),
    // A calligraphy brush.
    edit: icon('M20 4l-8 8M12 12l-2-2c-4 1-3 7-7 9 5 2 10 0 11-5z'),
    back: icon('M20 12H5M11 6l-6 6 6 6', 2.5),
    copy: icon('M9 9h11v11H9zM5 15H4V4h11v1'),
    copied: icon('M5 12.5l4.5 4.5L19 7', 2.5),
    help: icon('M8 8a4 4 0 1 1 6 3.5c-1.5.9-2 1.5-2 3M12 19v.5', 2.5),
    // A folding fan.
    style: icon('M12 20L3 9a13 13 0 0 1 18 0zM12 20L8 5.5M12 20l4-14.5'),
  },
  CompleteEffect,
  Effects,
};
