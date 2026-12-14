import { type ReactNode, useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { AddForm } from './components/AddForm';
import { CategoryHeading } from './components/CategoryHeading';
import { CategoryModal } from './components/CategoryModal';
import { ExportButton } from './components/ExportButton';
import { Guide } from './components/Guide';
import { ItemRow } from './components/ItemRow';
import { ResetButton } from './components/ResetButton';
import { StylePicker } from './components/StylePicker';
import {
  type Action, inOrder, type Item, load, loadCollapsed, loadHideHeader, reducer, save, saveCollapsed,
  saveHideHeader, sections, sinkDone, toText,
} from './store';
import { loadTheme, saveTheme, themes } from './themes';
import { useSinking } from './useSinking';

export function App() {
  const [data, dispatch] = useReducer(reducer, undefined, load);
  const { items, categories } = data;
  // The id of the new item whose category is being chosen.
  const [categorizing, setCategorizing] = useState<string | null>(null);
  const [view, setView] = useState<'today' | 'edit' | 'guide' | 'style'>('today');
  const [theme, setTheme] = useState(loadTheme);
  const [hideHeader, setHideHeader] = useState(loadHideHeader);
  const [collapsed, setCollapsed] = useState(loadCollapsed);
  // The category whose delete button has been tapped once.
  const [confirming, setConfirming] = useState<number | null>(null);
  const showAll = view === 'edit';
  const [justCompleted, setJustCompleted] = useState<string | null>(null);
  const sinking = useSinking(view);

  useEffect(() => save(data), [data]);
  useEffect(() => saveHideHeader(hideHeader), [hideHeader]);
  useEffect(() => saveCollapsed(collapsed), [collapsed]);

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
    setConfirming(null);
    if (action.type === 'moveUp' || action.type === 'moveDown') {
      moved.current = true;
      // A task moved into a closed section opens it, so it does not vanish.
      const into = reducer(data, action).items.find((item) => item.id === action.id);
      if (into) open(into.categoryId ?? 0);
    }
    setJustCompleted(completing ? action.id : null);
    if (action.type !== 'toggleDone') dispatch(action);
    else if (!completing) sinking.undo(action.id, () => dispatch(action));
    else {
      sinking.finish(action.id, theme.completeMs, () => dispatch(action),
        // Its effect is over, and would play again if left on a row that has moved.
        () => setJustCompleted((id) => (id === action.id ? null : id)));
    }
  }

  const toggle = (id: number) => {
    setConfirming(null);
    setCollapsed((ids) => (ids.has(id) ? new Set([...ids].filter((other) => other !== id)) : new Set(ids).add(id)));
  };
  const open = (id: number) => setCollapsed((ids) => new Set([...ids].filter((other) => other !== id)));

  const reset = useCallback(() => {
    navigator.vibrate?.(60);
    dispatch({ type: 'reset' });
  }, []);

  const ordered = inOrder(data);
  // The main screen has no headings, and finished tasks sink to the bottom.
  const today = sinkDone(ordered.filter((item) => item.onList), sinking.waiting);
  const { Effects, icons } = theme;

  function go(target: typeof view) {
    setView(target);
    setJustCompleted(null);
    setCategorizing(null);
    setConfirming(null);
    window.scrollTo(0, 0);
  }

  const navButton = (label: string, icon: ReactNode, target: typeof view) => (
    <button type="button" className="chip" aria-label={label} onClick={() => go(target)}>
      {icon}
    </button>
  );

  const row = (item: Item) => (
    <ItemRow key={item.id} item={item} showAll={showAll} theme={theme}
      justCompleted={justCompleted === item.id}
      isFirst={item.id === ordered[0].id && item.categoryId === undefined}
      isLast={item.id === ordered.at(-1)?.id && item.categoryId === categories.at(-1)?.id}
      onAction={handle} />
  );

  // Headings and tasks share one list, so a task that changes section keeps its row.
  const editList = categories.length === 0 ? ordered.map(row) : sections(data).flatMap(({ category, items }, i) => {
    const id = category?.id ?? 0;
    const isOpen = !collapsed.has(id);
    return [
      <CategoryHeading key={`category-${id}`} category={category} open={isOpen} icons={icons}
        isFirst={i === 1} isLast={i === categories.length} confirming={confirming === id}
        onToggle={() => toggle(id)} onConfirm={() => setConfirming(id)}
        onAction={(action) => {
          handle(action);
          // Ids can be used again, and a new category should start out open.
          if (action.type === 'deleteCategory') open(action.categoryId);
        }} />,
      ...(isOpen ? items.map(row) : []),
    ];
  });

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
                <ExportButton text={toText(ordered)} icons={icons} />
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
              if (!title.trim()) return;
              const id = crypto.randomUUID();
              handle({ type: 'add', id, title });
              setCategorizing(id);
            }} />
          )}

          <ul className="list">
            {showAll ? editList : today.map(row)}
            {(showAll ? items.length === 0 : today.length === 0) && (
              <li className="empty">
                {items.length > 0 ? 'Nothing on today’s list.' : showAll ? 'No tasks yet. Add one above.'
                  : `No tasks yet. Tap the ${hideHeader ? 'line above' : 'edit button'} to add one.`}
              </li>
            )}
          </ul>
          </>
        )}

        {categorized && (
          <CategoryModal item={categorized} categories={categories} icons={icons}
            onSelect={(categoryId) => handle({ type: 'setCategory', id: categorized.id, categoryId })}
            onAdd={(name) => handle({ type: 'addCategory', id: categorized.id, name })}
            onClose={() => {
              open(categorized.categoryId ?? 0);
              setCategorizing(null);
            }} />
        )}
      </main>
    </>
  );
}
