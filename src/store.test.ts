import { describe, expect, it } from 'vitest';
import { type Action, type Data, type Item, parse, inOrder, reducer as dataReducer, serialize, sinkDone, toText } from './store';

const item = (change: Partial<Item> = {}): Item => ({
  id: 'a',
  title: 'Dishes',
  inLibrary: false,
  onList: true,
  done: false,
  ...change,
});

const reducer = (items: Item[], action: Action) => dataReducer({ items, categories: [] }, action).items;

describe('categories', () => {
  const data: Data = {
    items: [item({ categoryId: 1 }), item({ id: 'b', categoryId: 2 }), item({ id: 'c' })],
    categories: [{ id: 1, name: 'Home' }, { id: 2, name: 'Work' }],
  };

  it('adds a category, even with a name in use, and gives it to the item', () => {
    const next = dataReducer(data, { type: 'addCategory', id: 'c', name: ' Home ' });
    expect(next.categories.at(-1)).toEqual({ id: 3, name: 'Home' });
    expect(next.items[2]).toEqual(item({ id: 'c', categoryId: 3 }));
  });

  it('ignores a blank name', () => {
    expect(dataReducer(data, { type: 'addCategory', id: 'c', name: '  ' })).toBe(data);
  });

  it('sets and clears the category of an item', () => {
    const set = dataReducer(data, { type: 'setCategory', id: 'c', categoryId: 2 });
    expect(set.items[2]).toEqual(item({ id: 'c', categoryId: 2 }));
    const cleared = dataReducer(set, { type: 'setCategory', id: 'c', categoryId: undefined });
    expect(cleared.items[2]).toStrictEqual(item({ id: 'c' }));
  });

  it('puts the items of a deleted category at the bottom of none', () => {
    const next = dataReducer(data, { type: 'deleteCategory', categoryId: 1 });
    expect(next.categories).toEqual([{ id: 2, name: 'Work' }]);
    expect(next.items).toStrictEqual([item({ id: 'b', categoryId: 2 }), item({ id: 'c' }), item()]);
  });

  it('show tasks with none first, then each category in order', () => {
    expect(inOrder(data).map((i) => i.id)).toEqual(['c', 'a', 'b']);
    const moved = dataReducer(data, { type: 'moveCategory', categoryId: 2, step: -1 });
    expect(inOrder(moved).map((i) => i.id)).toEqual(['c', 'b', 'a']);
    expect(dataReducer(data, { type: 'moveCategory', categoryId: 1, step: -1 })).toBe(data);
  });

  it('carry a task into the next or previous one past the end', () => {
    const state = (d: Data) => inOrder(d).map((i) => `${i.id}${i.categoryId ?? 0}`);
    const move = (d: Data, type: 'moveUp' | 'moveDown', id: string) => dataReducer(d, { type, id });
    expect(state(move(data, 'moveDown', 'c'))).toEqual(['c1', 'a1', 'b2']);
    expect(state(move(data, 'moveUp', 'b'))).toEqual(['c0', 'a1', 'b1']);
    expect(move(data, 'moveUp', 'c')).toBe(data);
    expect(move(data, 'moveDown', 'b')).toBe(data);
  });

  it('can be empty and still take a task', () => {
    const start: Data = { items: [item()], categories: [{ id: 1, name: 'Home' }, { id: 2, name: 'Work' }] };
    expect(dataReducer(start, { type: 'moveDown', id: 'a' }).items).toEqual([item({ categoryId: 1 })]);
  });

  it('are saved with the items, and unknown ids are dropped', () => {
    expect(parse(serialize(data))).toEqual(data);
    expect(parse(serialize({ items: data.items, categories: [] })).items[0]).toStrictEqual(item());
  });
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

  it('swaps an item with the one above or below it, except at the ends', () => {
    const items = [item(), item({ id: 'b' }), item({ id: 'c' })];
    const ids = (type: 'moveUp' | 'moveDown', id: string) => reducer(items, { type, id }).map((i) => i.id);
    expect(ids('moveDown', 'a')).toEqual(['b', 'a', 'c']);
    expect(ids('moveUp', 'c')).toEqual(['a', 'c', 'b']);
    expect(ids('moveUp', 'a')).toEqual(['a', 'b', 'c']);
    expect(ids('moveDown', 'c')).toEqual(['a', 'b', 'c']);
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
    const data = { items: [item()], categories: [] };
    expect(parse(serialize(data))).toEqual(data);
  });

  it('puts data saved as two lists into the order it was shown', () => {
    const items = [
      item({ id: 'old' }),
      item({ id: 'routine', inLibrary: true }),
      item({ id: 'new' }),
    ];
    const ids = parse(JSON.stringify({ version: 1, items })).items.map((item) => item.id);
    expect(ids).toEqual(['new', 'old', 'routine']);
  });

  it('falls back to an empty list for missing or bad data', () => {
    expect(parse(null)).toEqual({ items: [], categories: [] });
    expect(parse('not json')).toEqual({ items: [], categories: [] });
    expect(parse('{"version":99,"items":[]}')).toEqual({ items: [], categories: [] });
  });
});
