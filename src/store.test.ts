import { describe, expect, it } from 'vitest';
import { type Item, parse, reducer, serialize, sinkDone, toText } from './store';

const item = (change: Partial<Item> = {}): Item => ({
  id: 'a',
  title: 'Dishes',
  inLibrary: false,
  onList: true,
  done: false,
  ...change,
});

describe('reducer', () => {
  it('adds a trimmed one-off item and ignores blank titles', () => {
    expect(reducer([], { type: 'add', id: 'a', title: '  Dishes ' })).toEqual([item()]);
    expect(reducer([], { type: 'add', id: 'a', title: '   ' })).toEqual([]);
  });

  it('adds new items at the top', () => {
    const items = [item({ inLibrary: true })];
    expect(reducer(items, { type: 'add', id: 'b', title: 'New' })).toEqual([
      item({ id: 'b', title: 'New' }),
      ...items,
    ]);
  });

  it('keeps an item in place when it becomes a routine', () => {
    const items = [item({ id: 'b' }), item()];
    expect(reducer(items, { type: 'toggleLibrary', id: 'a' })).toEqual([
      item({ id: 'b' }),
      item({ inLibrary: true }),
    ]);
  });

  it('swaps an item with the one below it, except the last', () => {
    const items = [item(), item({ id: 'b' }), item({ id: 'c' })];
    const ids = (id: string) => reducer(items, { type: 'moveDown', id }).map((i) => i.id);
    expect(ids('a')).toEqual(['b', 'a', 'c']);
    expect(ids('b')).toEqual(['a', 'c', 'b']);
    expect(ids('c')).toEqual(['a', 'b', 'c']);
    expect(ids('missing')).toEqual(['a', 'b', 'c']);
  });

  it('clears done when an item is hidden', () => {
    const items = [item({ inLibrary: true, done: true })];
    expect(reducer(items, { type: 'toggleOnList', id: 'a' })).toEqual([
      item({ inLibrary: true, onList: false }),
    ]);
  });

  it('hides and shows a one-off item', () => {
    const hidden = reducer([item()], { type: 'toggleOnList', id: 'a' });
    expect(hidden).toEqual([item({ onList: false })]);
    expect(reducer(hidden, { type: 'toggleOnList', id: 'a' })).toEqual([item()]);
  });

  it('stays hidden when it stops being a routine', () => {
    const items = [item({ inLibrary: true, onList: false })];
    expect(reducer(items, { type: 'toggleLibrary', id: 'a' })).toEqual([item({ onList: false })]);
  });

  it('reset removes finished one-offs, unchecks library items and keeps the rest', () => {
    const items = [
      item(),
      item({ id: 'd', done: true }),
      item({ id: 'b', inLibrary: true, done: true }),
      item({ id: 'c', inLibrary: true, onList: false }),
    ];
    expect(reducer(items, { type: 'reset' })).toEqual([
      item(),
      item({ id: 'b', inLibrary: true }),
      item({ id: 'c', inLibrary: true, onList: false }),
    ]);
  });
});

describe('main screen order', () => {
  it('puts finished items last, in their own order, except those still waiting', () => {
    const items = [item({ done: true }), item({ id: 'b' }), item({ id: 'c', done: true }), item({ id: 'd' })];
    const ids = (waiting: string[]) => sinkDone(items, new Set(waiting)).map((i) => i.id);
    expect(ids([])).toEqual(['b', 'd', 'a', 'c']);
    expect(ids(['a'])).toEqual(['a', 'b', 'd', 'c']);
  });
});

describe('export', () => {
  it('lists every item in order, one per line', () => {
    const items = [
      item({ title: 'First', done: true }),
      item({ id: 'b', title: 'Second', inLibrary: true, onList: false }),
    ];
    expect(toText(items)).toBe('First\nSecond');
    expect(toText([])).toBe('');
  });
});

describe('storage', () => {
  it('round-trips items', () => {
    expect(parse(serialize([item()]))).toEqual([item()]);
  });

  it('puts data saved as two lists into the order it was shown', () => {
    const items = [
      item({ id: 'old' }),
      item({ id: 'routine', inLibrary: true }),
      item({ id: 'new' }),
    ];
    const ids = parse(JSON.stringify({ version: 1, items })).map((item) => item.id);
    expect(ids).toEqual(['new', 'old', 'routine']);
  });

  it('falls back to an empty list for missing or bad data', () => {
    expect(parse(null)).toEqual([]);
    expect(parse('not json')).toEqual([]);
    expect(parse('{"version":99,"items":[]}')).toEqual([]);
  });
});
