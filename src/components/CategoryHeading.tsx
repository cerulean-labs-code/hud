import type { Action, Category } from '../store';
import type { Theme } from '../themes/types';

interface Props {
  /** Left out for "None", which stays first and cannot be moved or deleted. */
  category?: Category;
  open: boolean;
  isFirst: boolean;
  /** The bottom category has a delete button where the others move down. */
  isLast: boolean;
  /** Whether the delete button has been tapped once. */
  confirming: boolean;
  icons: Theme['icons'];
  onToggle: () => void;
  onConfirm: () => void;
  onAction: (action: Action) => void;
}

export function CategoryHeading(
  { category, open, isFirst, isLast, confirming, icons, onToggle, onConfirm, onAction }: Props,
) {
  const name = category?.name ?? 'None';
  const move = (step: 1 | -1) =>
    category && onAction({ type: 'moveCategory', categoryId: category.id, step });

  return (
    <li className="category-head">
      <button type="button" className="category-toggle" aria-expanded={open} onClick={onToggle}>
        <span className="chevron" aria-hidden="true" />
        <span className="category-name">{name}</span>
      </button>
      {category && (
        <>
          <button type="button" className="tile" aria-label={`Move category “${name}” up`}
            disabled={isFirst} onClick={() => move(-1)}>
            {icons.moveUp}
          </button>
          {isLast ? (
            <button key="delete" type="button" className="tile delete" data-confirm={confirming}
              aria-label={confirming ? `Confirm delete “${name}”` : `Delete category “${name}”`}
              onClick={() => (confirming
                ? onAction({ type: 'deleteCategory', categoryId: category.id })
                : onConfirm())}>
              {confirming ? 'Confirm delete' : icons.remove}
            </button>
          ) : (
            <button key="down" type="button" className="tile" aria-label={`Move category “${name}” down`}
              onClick={() => move(1)}>
              {icons.moveDown}
            </button>
          )}
        </>
      )}
    </li>
  );
}
