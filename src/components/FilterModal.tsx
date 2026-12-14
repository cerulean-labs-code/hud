import type { Category } from '../store';
import type { Theme } from '../themes/types';
import { Modal } from './Modal';

interface Props {
  categories: Category[];
  /** Ids of the categories filtered out, with 0 for "None". */
  hidden: ReadonlySet<number>;
  icons: Theme['icons'];
  onToggle: (id: number) => void;
  onClose: () => void;
}

export function FilterModal({ categories, hidden, icons, onToggle, onClose }: Props) {
  return (
    <Modal title="Show categories" closeIcon={icons.remove} onClose={onClose}>
      {() => (
        <div className="choices" role="group" aria-label="Show categories">
          {[{ id: 0, name: 'None' }, ...categories].map(({ id, name }) => (
            <div key={id} className="choice">
              <button type="button" className="option check" role="checkbox" aria-checked={!hidden.has(id)}
                onClick={() => onToggle(id)}>
                {name}
                {!hidden.has(id) && icons.copied}
              </button>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
