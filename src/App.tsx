import { type ReactNode, useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { AddForm } from './components/AddForm';
import { CategoryModal } from './components/CategoryModal';
import { FilterModal } from './components/FilterModal';
import { ExportButton } from './components/ExportButton';
import { Guide } from './components/Guide';
import { ItemRow } from './components/ItemRow';
import { ResetButton } from './components/ResetButton';
import { StylePicker } from './components/StylePicker';
import {
  type Action, type Item, load, loadHidden, loadHideHeader, reducer, save, saveHidden, saveHideHeader, sinkDone, toText,
} from './store';
import { loadTheme, saveTheme, themes } from './themes';
import { useSinking } from './useSinking';

export function App() {
  const [data, dispatch] = useReducer(reducer, undefined, load);
  const { items, categories } = data;
  // The id of the item whose category is being chosen.
  const [categorizing, setCategorizing] = useState<string | null>(null);
  const [view, setView] = useState<'today' | 'edit' | 'guide' | 'style'>('today');
  const [theme, setTheme] = useState(loadTheme);
  const [hideHeader, setHideHeader] = useState(loadHideHeader);
  const [hidden, setHidden] = useState(loadHidden);
  const [filtering, setFiltering] = useState(false);
  const showAll = view === 'edit';
  const [justCompleted, setJustCompleted] = useState<string | null>(null);
  const sinking = useSinking(view);

  useEffect(() => save(data), [data]);
  useEffect(() => saveHideHeader(hideHeader), [hideHeader]);
  useEffect(() => saveHidden(hidden), [hidden]);

  // Moving a row in the page restarts its theme's entrance animation, so skip to the end of it.
  const moved = useRef(false);
  useLayoutEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    document.querySelectorAll('.row').forEach((row) => row.getAnimations().forEach((a) => a.finish()));
  }, [items]);

  useLayoutEffect(() => {
    saveTheme(theme);
    document.documentElement.dataset.theme = theme.id;
    document.documentElement.style.background = theme.themeColor;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.themeColor);
  }, [theme]);

  function handle(action: Action) {
    const completing =
      action.type === 'toggleDone' && !items.find((item) => item.id === action.id)?.done;
    if (completing) navigator.vibrate?.(20);
    if (action.type === 'moveDown') moved.current = true;
    setJustCompleted(completing ? action.id : null);
    if (action.type !== 'toggleDone') dispatch(action);
    else if (!completing) sinking.undo(action.id, () => dispatch(action));
    else {
      sinking.finish(action.id, theme.completeMs, () => dispatch(action),
        // Its effect is over, and would play again if left on a row that has moved.
        () => setJustCompleted((id) => (id === action.id ? null : id)));
    }
  }

  const toggleHidden = (id: number) =>
    setHidden((ids) => (ids.has(id) ? new Set([...ids].filter((other) => other !== id)) : new Set(ids).add(id)));

  const reset = useCallback(() => {
    navigator.vibrate?.(60);
    dispatch({ type: 'reset' });
  }, []);

  const visible = showAll
    ? items.filter((item) => !hidden.has(item.categoryId ?? 0))
    : sinkDone(items.filter((item) => item.onList), sinking.waiting);
  const { Effects, icons } = theme;

  function go(target: typeof view) {
    setView(target);
    setJustCompleted(null);
    setCategorizing(null);
    setFiltering(false);
    window.scrollTo(0, 0);
  }

  const navButton = (label: string, icon: ReactNode, target: typeof view) => (
    <button type="button" className="chip" aria-label={label} onClick={() => go(target)}>
      {icon}
    </button>
  );

  const row = (item: Item, index: number) => (
    <ItemRow key={item.id} item={item} showAll={showAll} theme={theme}
      justCompleted={justCompleted === item.id} belowId={visible[index + 1]?.id}
      onAction={handle} onCategory={setCategorizing} />
  );

  const categorized = items.find((item) => item.id === categorizing);

  return (
    <>
      {Effects && <Effects />}
      <main className="app">
        {view === 'today' && hideHeader ? (
          // The divider stands in for the header, and opens the edit screen.
          <button type="button" className="divider-button" aria-label="Edit list" onClick={() => go('edit')}>
            <span className="divider" />
          </button>
        ) : (
          <header className="header">
            {view === 'today' && (
              <>
                <h1 className="brand">H.U.D. Tracker</h1>
                {navButton('Edit list', icons.edit, 'edit')}
              </>
            )}
            {view === 'edit' && (
              <>
                {navButton('Back', icons.back, 'today')}
                <ResetButton onReset={reset} />
                <div className="group">
                <button type="button" className="chip filter" aria-label="Filter by category"
                  aria-haspopup="dialog" data-set={hidden.size > 0} onClick={() => setFiltering(true)}>
                  {hidden.size > 0 ? icons.filtered : icons.filter}
                </button>
                  <ExportButton text={toText(items)} icons={icons} />
                  {navButton('Style', icons.style, 'style')}
                  {navButton('How to use', icons.help, 'guide')}
                </div>
              </>
            )}
            {(view === 'guide' || view === 'style') && (
              <>
                {navButton('Back', icons.back, 'edit')}
                <h1 className="heading">{view === 'guide' ? 'Guide' : 'Style'}</h1>
                <span className="chip-space" />
              </>
            )}
          </header>
        )}

        {view === 'guide' ? (
          <Guide icons={icons} />
        ) : view === 'style' ? (
          <StylePicker themes={themes} selected={theme} onSelect={setTheme}
            hideHeader={hideHeader} onHideHeader={setHideHeader} />
        ) : (
          <>
          {showAll && (
            <AddForm label="New task" buttonLabel="Add task" icon={icons.add} onAdd={(title) => {
              handle({ type: 'add', id: crypto.randomUUID(), title });
              // A new task has no category, so show those or it would not appear.
              if (title.trim() && hidden.has(0)) toggleHidden(0);
            }} />
          )}

          <ul className="list">
            {visible.map(row)}
            {visible.length === 0 && (
              <li className="empty">
                {showAll && items.length > 0 ? 'The filter is hiding every task.' : items.length === 0 ? showAll ? 'No tasks yet. Add one above.' : `No tasks yet. Tap the ${hideHeader ? 'line above' : 'edit button'} to add one.` : 'Nothing on today’s list.'}
              </li>
            )}
          </ul>
          </>
        )}

        {categorized && (
          <CategoryModal item={categorized} categories={categories} icons={icons}
            onSelect={(categoryId) => handle({ type: 'setCategory', id: categorized.id, categoryId })}
            onAdd={(name) => handle({ type: 'addCategory', id: categorized.id, name })}
            onDelete={(categoryId) => {
              handle({ type: 'deleteCategory', categoryId });
              // Ids can be used again, and a new category should start out shown.
              if (hidden.has(categoryId)) toggleHidden(categoryId);
            }}
            onClose={() => setCategorizing(null)} />
        )}
        {filtering && (
          <FilterModal categories={categories} hidden={hidden} icons={icons} onToggle={toggleHidden}
            onClose={() => setFiltering(false)} />
        )}
      </main>
    </>
  );
}
