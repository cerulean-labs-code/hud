import type { Action, Item } from '../store';
import type { Theme } from '../themes/types';

interface Props {
  item: Item;
  showAll: boolean;
  justCompleted: boolean;
  /** At the very top or bottom of the edit screen. */
  isFirst: boolean;
  isLast: boolean;
  theme: Theme;
  onAction: (action: Action) => void;
}

export function ItemRow({ item, showAll, justCompleted, isFirst, isLast, theme, onAction }: Props) {
  const { id, title, inLibrary, onList, done } = item;
  const { icons, CompleteEffect } = theme;
  const label = <span className="title">{title}</span>;

  return (
    <li className="row" data-id={id} data-done={done} data-on-list={onList} data-saved={inLibrary}
      data-just-completed={justCompleted}>
      {showAll ? (
        <>
          <span className="row-tools">
            <button type="button" className="tile bookmark" aria-label={`Routine: “${title}”`}
              aria-pressed={inLibrary} onClick={() => onAction({ type: 'toggleLibrary', id })}>
              {inLibrary ? icons.bookmarked : icons.bookmark}
            </button>
            <button type="button" className="tile" aria-label={`Move “${title}” up`} disabled={isFirst}
              onClick={() => onAction({ type: 'moveUp', id })}>
              {icons.moveUp}
            </button>
            <button type="button" className="tile" aria-label={`Move “${title}” down`} disabled={isLast}
              onClick={() => onAction({ type: 'moveDown', id })}>
              {icons.moveDown}
            </button>
            <button type="button" className="tile" aria-label={`Delete “${title}”`}
              onClick={() => onAction({ type: 'remove', id })}>
              {icons.remove}
            </button>
          </span>
          {/* Stretched over the whole row by CSS, with the other buttons above it. */}
          <button type="button" className="row-main" role="switch" aria-checked={onList}
            onClick={() => onAction({ type: 'toggleOnList', id })}>
            {label}
          </button>
        </>
      ) : (
        <button type="button" className="row-main" role="checkbox" aria-checked={done}
          onClick={() => onAction({ type: 'toggleDone', id })}>
          {label}
          {inLibrary && <span className="visually-hidden">(routine)</span>}
          {inLibrary && <span className="routine-mark" aria-hidden="true" />}
        </button>
      )}

      {justCompleted && CompleteEffect && <CompleteEffect />}
    </li>
  );
}
