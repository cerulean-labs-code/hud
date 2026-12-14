import { useEffect, useRef } from 'react';
import type { Category, Item } from '../store';
import type { Theme } from '../themes/types';
import { AddForm } from './AddForm';

interface Props {
  item: Item;
  categories: Category[];
  icons: Theme['icons'];
  onSelect: (categoryId: number | undefined) => void;
  /** Adds a category and gives it to the item. */
  onAdd: (name: string) => void;
  onClose: () => void;
}

/** Asks which category a new task belongs to. Closing it leaves the task at "None". */
export function CategoryModal({ item, categories, icons, onSelect, onAdd, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  // Closing the dialog itself returns focus to where it was.
  const close = () => dialog.current?.close();

  return (
    // A tap outside the panel lands on the dialog itself.
    <dialog ref={dialog} className="modal" aria-label={`Category for “${item.title}”`} onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}>
      <div className="panel">
        <div className="modal-head">
          <h2>Category</h2>
          <button type="button" className="tile" aria-label="Close" onClick={close}>{icons.remove}</button>
        </div>

        <div className="choices" role="radiogroup" aria-label="Category">
          {[{ id: undefined, name: 'None' }, ...categories].map(({ id, name }) => (
            <button key={id ?? 0} type="button" className="option" role="radio"
              aria-checked={item.categoryId === id}
              onClick={() => {
                onSelect(id);
                close();
              }}>
              {name}
            </button>
          ))}
        </div>

        <AddForm label="New category" buttonLabel="Add category" icon={icons.add}
          onAdd={(name) => {
            if (!name.trim()) return;
            onAdd(name);
            close();
          }} />
      </div>
    </dialog>
  );
}
