import { type ReactNode, useCallback, useEffect, useLayoutEffect, useReducer, useState } from 'react';
import { AddForm } from './components/AddForm';
import { ExportButton } from './components/ExportButton';
import { Guide } from './components/Guide';
import { HoldButton } from './components/HoldButton';
import { ItemRow } from './components/ItemRow';
import { StylePicker } from './components/StylePicker';
import { type Action, type Item, load, reducer, save, split, toText } from './store';
import { loadTheme, saveTheme, themes } from './themes';

export function App() {
  const [items, dispatch] = useReducer(reducer, undefined, load);
  const [view, setView] = useState<'today' | 'edit' | 'guide' | 'style'>('today');
  const [theme, setTheme] = useState(loadTheme);
  const showAll = view === 'edit';
  const [justCompleted, setJustCompleted] = useState<string | null>(null);

  useEffect(() => save(items), [items]);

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
    setJustCompleted(completing ? action.id : null);
    dispatch(action);
  }

  const reset = useCallback(() => {
    navigator.vibrate?.(60);
    dispatch({ type: 'reset' });
  }, []);

  const visible = showAll ? items : items.filter((item) => item.onList);
  const { oneOffs, library } = split(visible);
  const { Effects, icons } = theme;

  const navButton = (label: string, icon: ReactNode, target: typeof view) => (
    <button type="button" className="chip" aria-label={label}
      onClick={() => {
        setView(target);
        setJustCompleted(null);
        window.scrollTo(0, 0);
      }}>
      {icon}
    </button>
  );

  const row = (item: Item) => (
    <ItemRow key={item.id} item={item} showAll={showAll} theme={theme}
      justCompleted={justCompleted === item.id} onAction={handle} />
  );

  return (
    <>
      {Effects && <Effects />}
      <main className="app">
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
              <HoldButton onHold={reset}>Hold to reset</HoldButton>
              <div className="group">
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

        {view === 'guide' ? (
          <Guide icons={icons} />
        ) : view === 'style' ? (
          <StylePicker themes={themes} selected={theme} onSelect={setTheme} />
        ) : (
          <>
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
          </>
        )}
      </main>
    </>
  );
}
