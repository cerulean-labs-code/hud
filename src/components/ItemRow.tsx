import type { Action, Item } from '../store';
import type { Theme } from '../themes/types';

interface Props {
  item: Item;
  showAll: boolean;
  justCompleted: boolean;
  theme: Theme;
  onAction: (action: Action) => void;
}

export function ItemRow({ item, showAll, justCompleted, theme, onAction }: Props) {
  const { id, title, inLibrary, onList, done } = item;
  const { icons, CompleteEffect } = theme;
  // The inner span stays inline, so themes can style each line of a wrapped title.
  const label = (
    <span className="title">
      <span className="label">{title}</span>
    </span>
  );

  return (
    <li className="row" data-done={done} data-on-list={onList} data-saved={inLibrary}
      data-just-completed={justCompleted}>
      {!showAll ? (
        <button type="button" className="row-main" role="checkbox" aria-checked={done}
          onClick={() => onAction({ type: 'toggleDone', id })}>
          {label}
        </button>
      ) : inLibrary ? (
        <button type="button" className="row-main" role="switch" aria-checked={onList}
          onClick={() => onAction({ type: 'toggleOnList', id })}>
          {label}
        </button>
      ) : (
        <div className="row-main">
          {label}
        </div>
      )}

      {showAll && (
        <button type="button" className="tile"
          aria-label={inLibrary ? `Remove “${title}” from routines` : `Save “${title}” to routines`}
          onClick={() => onAction({ type: 'toggleLibrary', id })}>
          {inLibrary ? icons.fromLibrary : icons.toLibrary}
        </button>
      )}

      {showAll && (
        <button type="button" className="tile" aria-label={`Delete “${title}”`}
          onClick={() => onAction({ type: 'remove', id })}>
          {icons.remove}
        </button>
      )}

      {justCompleted && CompleteEffect && <CompleteEffect />}
    </li>
  );
}
