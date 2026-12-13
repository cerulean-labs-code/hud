import { describe, expect, it } from 'vitest';
import { type Item, parse, reducer, serialize, toText } from './store';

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

  it('clears done when a library item is taken off the list', () => {
    const items = [item({ inLibrary: true, done: true })];
    expect(reducer(items, { type: 'toggleOnList', id: 'a' })).toEqual([
      item({ inLibrary: true, onList: false }),
    ]);
  });

  it('cannot take a one-off item off the list', () => {
    expect(reducer([item()], { type: 'toggleOnList', id: 'a' })).toEqual([item()]);
  });

  it('puts an item on the list when it leaves the library', () => {
    const items = [item({ inLibrary: true, onList: false })];
    expect(reducer(items, { type: 'toggleLibrary', id: 'a' })).toEqual([item()]);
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

describe('export', () => {
  it('lists one-offs newest first, then library items, split by dashes', () => {
    const items = [
      item({ title: 'Old one-off' }),
      item({ id: 'b', title: 'Dishes', inLibrary: true, onList: false }),
      item({ id: 'c', title: 'New one-off', done: true }),
    ];
    expect(toText(items)).toBe('New one-off\nOld one-off\n---\nDishes');
  });

  it('leaves out the dashes when only one list has items', () => {
    expect(toText([item()])).toBe('Dishes');
    expect(toText([])).toBe('');
  });
});

describe('storage', () => {
  it('round-trips items', () => {
    expect(parse(serialize([item()]))).toEqual([item()]);
  });

  it('falls back to an empty list for missing or bad data', () => {
    expect(parse(null)).toEqual([]);
    expect(parse('not json')).toEqual([]);
    expect(parse('{"version":99,"items":[]}')).toEqual([]);
  });
});
