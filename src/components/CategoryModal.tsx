import { useState } from 'react';
import type { Category, Item } from '../store';
import type { Theme } from '../themes/types';
import { AddForm } from './AddForm';
import { Modal } from './Modal';

interface Props {
  item: Item;
  categories: Category[];
  icons: Theme['icons'];
  onSelect: (categoryId: number | undefined) => void;
  /** Adds a category and gives it to the item. */
  onAdd: (name: string) => void;
  onDelete: (categoryId: number) => void;
  onClose: () => void;
}

export function CategoryModal({ item, categories, icons, onSelect, onAdd, onDelete, onClose }: Props) {
  // The category whose delete button has been tapped once.
  const [confirming, setConfirming] = useState<number | null>(null);

  const option = (close: () => void, id: number | undefined, name: string) => (
    <button type="button" className="option" role="radio" aria-checked={item.categoryId === id}
      onClick={() => {
        onSelect(id);
        close();
      }}>
      {name}
    </button>
  );

  return (
    <Modal title="Category" label={`Category for “${item.title}”`} closeIcon={icons.remove} onClose={onClose}>
      {(close) => (
        <>
          <div className="choices" role="radiogroup" aria-label="Category">
            <div className="choice">{option(close, undefined, 'None')}</div>
            {categories.map(({ id, name }) => (
              <div key={id} className="choice">
                {option(close, id, name)}
                <button type="button" className="tile" data-confirm={confirming === id}
                  aria-label={confirming === id ? `Confirm delete “${name}”` : `Delete “${name}”`}
                  onClick={() => {
                    if (confirming === id) onDelete(id);
                    setConfirming(confirming === id ? null : id);
                  }}>
                  {confirming === id ? 'Confirm delete' : icons.remove}
                </button>
              </div>
            ))}
          </div>

          <AddForm label="New category" buttonLabel="Add category" icon={icons.add}
            onAdd={(name) => {
              if (!name.trim()) return;
              onAdd(name);
              close();
            }} />
        </>
      )}
    </Modal>
  );
}
