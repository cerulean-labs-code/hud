import type { Action, Item } from '../store';
import type { Theme } from '../themes/types';

interface Props {
  item: Item;
  showAll: boolean;
  justCompleted: boolean;
  /** The next item on screen, which "move down" swaps with. */
  belowId: string | undefined;
  theme: Theme;
  onAction: (action: Action) => void;
  onCategory: (id: string) => void;
}

export function ItemRow({ item, showAll, justCompleted, belowId, theme, onAction, onCategory }: Props) {
  const { id, title, inLibrary, onList, done, categoryId } = item;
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
            <button type="button" className="tile category" aria-label={`Category for “${title}”`}
              aria-haspopup="dialog" data-set={categoryId !== undefined} onClick={() => onCategory(id)}>
              {categoryId === undefined ? icons.tag : icons.tagged}
            </button>
            <button type="button" className="tile" aria-label={`Move “${title}” down`} disabled={!belowId}
              onClick={() => belowId && onAction({ type: 'moveDown', id, belowId })}>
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
