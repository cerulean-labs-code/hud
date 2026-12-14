import '@fontsource/monoton/latin-400.css';
import '@fontsource/mr-dafoe/latin-400.css';
import '@fontsource/quicksand/latin-600.css';
import type { Theme } from './types';
import './sunset.css';

const icon = (path: string, weight = 2.5) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

function CompleteEffect() {
  return (
    <span className="rad" aria-hidden="true">
      <span className="wave" />
      <span className="ripple" />
      <span className="word">done</span>
    </span>
  );
}

/** A palm silhouette: a curved trunk under a crown of drooping fronds. */
const palm = (className: string) => (
  <svg className={`palm ${className}`} viewBox="0 0 120 220" fill="#12041f">
    <path d="M52 220C60 160 62 112 56 66l8-2c10 48 10 98 6 156z" />
    <g className="crown">
      <path d="M60 64C40 40 16 40 2 56c20-6 36 0 56 12z" />
      <path d="M60 64C46 30 22 16 4 22c24 6 36 22 52 46z" />
      <path d="M58 64C58 30 74 8 100 6 80 20 70 40 64 66z" />
      <path d="M60 64c18-26 44-30 58-14-22-4-36 4-54 18z" />
      <path d="M60 64c22-6 42 6 48 30-14-16-30-22-50-24z" />
      <path d="M60 64c-22-4-40 8-46 32 14-16 28-24 48-24z" />
    </g>
  </svg>
);

function Effects() {
  return (
    <div className="horizon-view" aria-hidden="true">
      <span className="twinkles" />
      <span className="sol" />
      <span className="sea" />
      {palm('west')}
      {palm('east')}
    </div>
  );
}

export const sunset: Theme = {
  id: 'sunset',
  name: 'sunset',
  swatch: ['#3b1260', '#ff7a45'],
  themeColor: '#160833',
  completeMs: 1850,
  icons: {
    tag: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500'),
    tagged: icon('M3 3h8l10 10-8 8L3 11zM7.500 7v.500'),
    filter: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z', 2),
    filtered: icon('M3 4h18l-7 8.500V19l-4 2v-8.500z', 2),
    moveDown: icon('M6 6l6 6 6-6M6 13l6 6 6-6'),
    bookmark: icon('M6 4h12v17l-6-5-6 5z'),
    bookmarked: icon('M6 4h12v17l-6-5-6 5z'),
    add: icon('M12 5v14M5 12h14', 3.5),
    remove: icon('M6 6l12 12M18 6L6 18', 3),
    edit: icon('M4 20v-4L16 4l4 4L8 20zM14 6l4 4', 2),
    back: icon('M20 12H5M11 6l-6 6 6 6'),
    copy: icon('M9 9h11v11H9zM5 15H4V4h11v1', 2),
    copied: icon('M5 12.5l4.5 4.5L19 7', 3),
    help: icon('M8 8a4 4 0 1 1 6 3.5c-1.5.9-2 1.5-2 3M12 19v.5', 3),
    // A setting sun.
    style: icon('M6 14a6 6 0 0 1 12 0M2 14h20M5 18h14M9 21.500h6M12 3v2M4 7l1.500 1.500M20 7l-1.500 1.500', 2),
  },
  CompleteEffect,
  Effects,
};
