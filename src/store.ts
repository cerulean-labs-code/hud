/**
 * "Library" items are shown to the user as routines. `onList` is false for items hidden from today's list.
 * The order of the array is the order on screen.
 */
export interface Item {
  id: string;
  title: string;
  inLibrary: boolean;
  onList: boolean;
  done: boolean;
}

export type Action =
  | { type: 'add'; id: string; title: string }
  | { type: 'toggleDone'; id: string }
  | { type: 'toggleOnList'; id: string }
  | { type: 'toggleLibrary'; id: string }
  | { type: 'moveDown'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'reset' };

export function reducer(items: Item[], action: Action): Item[] {
  const update = (id: string, change: (item: Item) => Item) =>
    items.map((item) => (item.id === id ? change(item) : item));

  switch (action.type) {
    case 'add': {
      const title = action.title.trim();
      if (!title) return items;
      return [{ id: action.id, title, inLibrary: false, onList: true, done: false }, ...items];
    }
    case 'toggleDone':
      return update(action.id, (item) => ({ ...item, done: !item.done }));
    case 'toggleOnList':
      return update(action.id, (item) => ({ ...item, onList: !item.onList, done: false }));
    case 'toggleLibrary':
      return update(action.id, (item) => ({ ...item, inLibrary: !item.inLibrary }));
    case 'moveDown': {
      // Swaps with the item below; the last item has nowhere to go.
      const index = items.findIndex((item) => item.id === action.id);
      if (index < 0 || index === items.length - 1) return items;
      const moved = [...items];
      [moved[index], moved[index + 1]] = [moved[index + 1], moved[index]];
      return moved;
    }
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'reset':
      // Finished one-offs are dropped; unfinished ones carry over.
      return items
        .filter((item) => item.inLibrary || !item.done)
        .map((item) => ({ ...item, done: false }));
  }
}

/** Main screen order: finished items go below the rest, except any still `waiting` to move. */
export function sinkDone(items: Item[], waiting: ReadonlySet<string>) {
  const sunk = (item: Item) => item.done && !waiting.has(item.id);
  return [...items.filter((item) => !sunk(item)), ...items.filter(sunk)];
}

/** Plain text for the clipboard: one task per line. */
export const toText = (items: Item[]) => items.map((item) => item.title).join('\n');

const STORAGE_KEY = 'hud';
const VERSION = 1;

function isItem(value: unknown): value is Item {
  const item = value as Item;
  return (
    typeof item?.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.inLibrary === 'boolean' &&
    typeof item.onList === 'boolean' &&
    typeof item.done === 'boolean'
  );
}

/**
 * Data saved before the two lists were combined has no `combined` flag. It listed
 * one-offs newest first, stored oldest first, with routines below them.
 */
function combine(items: Item[]) {
  return [
    ...items.filter((item) => !item.inLibrary).reverse(),
    ...items.filter((item) => item.inLibrary),
  ];
}

export function parse(raw: string | null): Item[] {
  try {
    const data = JSON.parse(raw ?? 'null');
    if (data?.version !== VERSION || !Array.isArray(data.items)) return [];
    const items: Item[] = data.items.filter(isItem);
    return data.combined ? items : combine(items);
  } catch {
    return [];
  }
}

// A flag rather than a new version number: an older build of the app can still read
// this, where it would treat an unknown version as an empty list and save over it.
export const serialize = (items: Item[]) => JSON.stringify({ version: VERSION, combined: true, items });
export const load = () => parse(localStorage.getItem(STORAGE_KEY));
export const save = (items: Item[]) => localStorage.setItem(STORAGE_KEY, serialize(items));

const HIDE_HEADER_KEY = 'hud-hide-header';

export const loadHideHeader = () => localStorage.getItem(HIDE_HEADER_KEY) === 'true';
export const saveHideHeader = (hide: boolean) => localStorage.setItem(HIDE_HEADER_KEY, String(hide));
