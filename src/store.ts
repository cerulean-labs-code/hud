/** "Library" items are shown to the user as routines. Every item is in the library, on today's list, or both. */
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
  | { type: 'remove'; id: string }
  | { type: 'reset' };

export function reducer(items: Item[], action: Action): Item[] {
  const update = (id: string, change: (item: Item) => Item) =>
    items.map((item) => (item.id === id ? change(item) : item));

  switch (action.type) {
    case 'add': {
      const title = action.title.trim();
      if (!title) return items;
      return [...items, { id: action.id, title, inLibrary: false, onList: true, done: false }];
    }
    case 'toggleDone':
      return update(action.id, (item) => ({ ...item, done: !item.done }));
    case 'toggleOnList':
      // One-off items exist only on the list, so they can't be toggled off it.
      return update(action.id, (item) =>
        item.inLibrary ? { ...item, onList: !item.onList, done: false } : item,
      );
    case 'toggleLibrary':
      // An item leaving the library stays on the list, so it never vanishes.
      return update(action.id, (item) => ({
        ...item,
        inLibrary: !item.inLibrary,
        onList: item.inLibrary ? true : item.onList,
      }));
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'reset':
      // Finished one-offs are dropped; unfinished ones carry over.
      return items
        .filter((item) => item.inLibrary || !item.done)
        .map((item) => ({ ...item, done: false }));
  }
}

/** One-offs (newest first) and library items, in the order the screen shows them. */
export function split(items: Item[]) {
  return {
    oneOffs: items.filter((item) => !item.inLibrary).reverse(),
    library: items.filter((item) => item.inLibrary),
  };
}

/** Plain text for the clipboard: the two lists with a line of dashes between them. */
export function toText(items: Item[]) {
  const { oneOffs, library } = split(items);
  return [oneOffs, library]
    .filter((list) => list.length > 0)
    .map((list) => list.map((item) => item.title).join('\n'))
    .join('\n---\n');
}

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

export function parse(raw: string | null): Item[] {
  try {
    const data = JSON.parse(raw ?? 'null');
    return data?.version === VERSION && Array.isArray(data.items) ? data.items.filter(isItem) : [];
  } catch {
    return [];
  }
}

export const serialize = (items: Item[]) => JSON.stringify({ version: VERSION, items });
export const load = () => parse(localStorage.getItem(STORAGE_KEY));
export const save = (items: Item[]) => localStorage.setItem(STORAGE_KEY, serialize(items));
