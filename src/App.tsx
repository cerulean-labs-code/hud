import { useCallback, useEffect, useLayoutEffect, useReducer, useState } from 'react';
import { AddForm } from './components/AddForm';
import { HoldButton } from './components/HoldButton';
import { ItemRow } from './components/ItemRow';
import { type Action, type Item, load, reducer, save } from './store';
import { cyberpunk } from './themes/cyberpunk';

// The active skin. `plain` is the other one; a theme picker would choose here.
const theme = cyberpunk;

export function App() {
  const [items, dispatch] = useReducer(reducer, undefined, load);
  const [showAll, setShowAll] = useState(false);
  const [justCompleted, setJustCompleted] = useState<string | null>(null);

  useEffect(() => save(items), [items]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme.id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.themeColor);
  }, []);

  function handle(action: Action) {
    const completing =
      action.type === 'toggleDone' && !items.find((item) => item.id === action.id)?.done;
    if (completing) navigator.vibrate?.(20);
    setJustCompleted(completing ? action.id : null);
    dispatch(action);
  }

  const reset = useCallback(() => {
    navigator.vibrate?.(60);
    dispatch({ type: 'reset' });
  }, []);

  const visible = showAll ? items : items.filter((item) => item.onList);
  // One-off tasks come first, newest at the top; library tasks keep the order they were added.
  const oneOffs = visible.filter((item) => !item.inLibrary).reverse();
  const library = visible.filter((item) => item.inLibrary);
  const { Effects } = theme;

  const row = (item: Item) => (
    <ItemRow key={item.id} item={item} showAll={showAll} theme={theme}
      justCompleted={justCompleted === item.id} onAction={handle} />
  );

  return (
    <>
      {Effects && <Effects />}
      <main className="app">
        <header className="header">
          {showAll ? (
            <HoldButton onHold={reset}>Hold to reset</HoldButton>
          ) : (
            <h1 className="brand">H.U.D. Tracker</h1>
          )}
          <button type="button" className="chip" aria-label={showAll ? 'Back' : 'Edit list'}
            onClick={() => {
              setShowAll(!showAll);
              setJustCompleted(null);
            }}>
            {showAll ? theme.icons.back : theme.icons.edit}
          </button>
        </header>

        {showAll && (
          <AddForm icon={theme.icons.add} onAdd={(title) => handle({ type: 'add', id: crypto.randomUUID(), title })} />
        )}

        <ul className="list">
          {oneOffs.map(row)}
          {oneOffs.length > 0 && library.length > 0 && <li className="divider" role="separator" />}
          {library.map(row)}
          {visible.length === 0 && (
            <li className="empty">
              {items.length === 0 ? showAll ? 'No tasks yet. Add one above.' : 'No tasks yet. Tap the edit button to add one.' : 'Nothing on today’s list.'}
            </li>
          )}
        </ul>
      </main>
    </>
  );
}
