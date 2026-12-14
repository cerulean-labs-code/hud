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
  /** The `id` of a category; left out for "None". */
  categoryId?: number;
}

export interface Category {
  id: number;
  name: string;
}

export interface Data {
  items: Item[];
  categories: Category[];
}

export type Action =
  | { type: 'add'; id: string; title: string }
  | { type: 'toggleDone'; id: string }
  | { type: 'toggleOnList'; id: string }
  | { type: 'toggleLibrary'; id: string }
  /** Swaps with `belowId`, the next item on screen. */
  | { type: 'moveDown'; id: string; belowId: string }
  | { type: 'remove'; id: string }
  | { type: 'reset' }
  | { type: 'setCategory'; id: string; categoryId: number | undefined }
  /** Adds a category and gives it to the item `id`. */
  | { type: 'addCategory'; id: string; name: string }
  | { type: 'deleteCategory'; categoryId: number };

type CategoryAction = Extract<Action, { type: 'setCategory' | 'addCategory' | 'deleteCategory' }>;

const withCategory = (item: Item, categoryId: number | undefined): Item => {
  const { categoryId: _, ...rest } = item;
  return categoryId === undefined ? rest : { ...rest, categoryId };
};

export function reducer(data: Data, action: Action): Data {
  const { items, categories } = data;
  const assign = (matches: (item: Item) => boolean, categoryId: number | undefined) =>
    items.map((item) => (matches(item) ? withCategory(item, categoryId) : item));

  switch (action.type) {
    case 'setCategory':
      return { categories, items: assign((item) => item.id === action.id, action.categoryId) };
    case 'addCategory': {
      const name = action.name.trim();
      if (!name) return data;
      const id = Math.max(0, ...categories.map((category) => category.id)) + 1;
      return { categories: [...categories, { id, name }], items: assign((item) => item.id === action.id, id) };
    }
    case 'deleteCategory':
      return {
        categories: categories.filter((category) => category.id !== action.categoryId),
        items: assign((item) => item.categoryId === action.categoryId, undefined),
      };
    default:
      return { categories, items: itemsReducer(items, action) };
  }
}

function itemsReducer(items: Item[], action: Exclude<Action, CategoryAction>): Item[] {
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
      const from = items.findIndex((item) => item.id === action.id);
      const to = items.findIndex((item) => item.id === action.belowId);
      if (from < 0 || to < 0) return items;
      const moved = [...items];
      [moved[from], moved[to]] = [moved[to], moved[from]];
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

function isCategory(value: unknown): value is Category {
  const category = value as Category;
  return Number.isInteger(category?.id) && typeof category.name === 'string';
}

export function parse(raw: string | null): Data {
  try {
    const data = JSON.parse(raw ?? 'null');
    if (data?.version === VERSION && Array.isArray(data.items)) {
      const categories: Category[] = Array.isArray(data.categories) ? data.categories.filter(isCategory) : [];
      const known = new Set(categories.map((category) => category.id));
      const items = data.items.filter(isItem).map((item: Item) =>
        item.categoryId === undefined || known.has(item.categoryId) ? item : withCategory(item, undefined));
      return { items: data.combined ? items : combine(items), categories };
    }
  } catch {
    // Unreadable data is treated as none.
  }
  return { items: [], categories: [] };
}

// A flag rather than a new version number: an older build of the app can still read
// this, where it would treat an unknown version as an empty list and save over it.
export const serialize = ({ items, categories }: Data) =>
  JSON.stringify({ version: VERSION, combined: true, items, categories });
export const load = () => parse(localStorage.getItem(STORAGE_KEY));
export const save = (data: Data) => localStorage.setItem(STORAGE_KEY, serialize(data));

const HIDE_HEADER_KEY = 'hud-hide-header';

export const loadHideHeader = () => localStorage.getItem(HIDE_HEADER_KEY) === 'true';
export const saveHideHeader = (hide: boolean) => localStorage.setItem(HIDE_HEADER_KEY, String(hide));

const HIDDEN_KEY = 'hud-hidden-categories';

/** Ids of the categories filtered out of the edit screen, with 0 for "None". */
export function loadHidden(): ReadonlySet<number> {
  try {
    const ids = JSON.parse(localStorage.getItem(HIDDEN_KEY) ?? '[]');
    return new Set(Array.isArray(ids) ? ids.filter(Number.isInteger) : []);
  } catch {
    return new Set();
  }
}
export const saveHidden = (ids: ReadonlySet<number>) => localStorage.setItem(HIDDEN_KEY, JSON.stringify([...ids]));
