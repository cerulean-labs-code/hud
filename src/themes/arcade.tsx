import '@fontsource/press-start-2p/latin-400.css';
import '@fontsource/vt323/latin-400.css';
import type { CSSProperties } from 'react';
import type { Theme } from './types';
import './arcade.css';

/** Draws an icon or sprite from rows of text: "#" is a filled pixel. */
const pixels = (rows: string[], className?: string, fill = 'currentColor') => (
  <svg className={className} viewBox={`0 0 ${rows[0].length} ${rows.length}`} fill={fill}
    shapeRendering="crispEdges" aria-hidden="true">
    {rows.flatMap((row, y) =>
      [...row].map((cell, x) => cell === '#' && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />),
    )}
  </svg>
);

const vars = (values: Record<string, string>) => values as CSSProperties;

const COIN = [
  '..####..',
  '.######.',
  '###..###',
  '###.####',
  '###.####',
  '###..###',
  '.######.',
  '..####..',
];

// Pixel debris: travel (px) and color.
const BITS = [
  [-90, -30, '#ff4d6d'], [-60, 34, '#3df5ff'], [-34, -48, '#ffe14d'], [-10, 40, '#6dff6d'],
  [16, -52, '#3df5ff'], [40, 36, '#ffe14d'], [64, -36, '#6dff6d'], [92, 24, '#ff4d6d'],
] as const;

function CompleteEffect() {
  return (
    <span className="bonus" aria-hidden="true">
      <span className="flash" />
      {BITS.map(([x, y, color]) => (
        <span key={x} className="bit" style={vars({ '--x': `${x}px`, '--y': `${y}px`, background: color })} />
      ))}
      <span className="coin">{pixels(COIN, undefined, '#ffd21f')}</span>
      <span className="points">+100</span>
    </span>
  );
}

function Effects() {
  return (
    <div className="cabinet" aria-hidden="true">
      <span className="stars far" />
      <span className="stars near" />
      <span className="hills" />
      <span className="ground" />
    </div>
  );
}

export const arcade: Theme = {
  id: 'arcade',
  name: 'arcade',
  swatch: ['#0c0a2e', '#ffd21f'],
  themeColor: '#0c0a2e',
  completeMs: 1350,
  icons: {
    tag: pixels(['#####...', '#...##..', '#.#..##.', '#.....##', '##....##', '.##..##.', '..####..', '...##...']),
    tagged: pixels(['#####...', '######..', '##.####.', '########', '########', '.######.', '..####..', '...##...']),
    filter: pixels(['########', '#......#', '.#....#.', '..#..#..', '...##...', '...##...', '...##...', '...#....']),
    filtered: pixels(['########', '########', '.######.', '..####..', '...##...', '...##...', '...##...', '...#....']),
    moveDown: pixels(['##....##', '.##..##.', '..####..', '##.##.##', '.##..##.', '..####..', '...##...', '........']),
    bookmark: pixels(['.######.', '.#....#.', '.#....#.', '.#....#.', '.#....#.', '.#.##.#.', '.##..##.', '.#....#.']),
    bookmarked: pixels(['.######.', '.######.', '.######.', '.######.', '.######.', '.######.', '.##..##.', '.#....#.']),
    add: pixels(['...##...', '...##...', '...##...', '########', '########', '...##...', '...##...', '...##...']),
    remove: pixels(['##....##', '###..###', '.######.', '..####..', '..####..', '.######.', '###..###', '##....##']),
    edit: pixels(['.....##.', '....####', '...#.###', '..#...#.', '.#...#..', '#...#...', '##.#....', '###.....']),
    back: pixels(['...#....', '..##....', '.###....', '########', '########', '.###....', '..##....', '...#....']),
    copy: pixels(['#####...', '#...#...', '#.######', '#.#....#', '###....#', '..#....#', '..#....#', '..######']),
    copied: pixels(['........', '.......#', '......##', '#....##.', '##..##..', '.####...', '..##....', '........']),
    help: pixels(['..####..', '.##..##.', '.....##.', '....##..', '...##...', '...##...', '........', '...##...']),
    // A joystick.
    style: pixels(['..###...', '..###...', '...#....', '...#....', '...#..##', '.######.', '########', '########']),
  },
  CompleteEffect,
  Effects,
};
