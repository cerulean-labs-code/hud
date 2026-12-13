import { type FormEvent, type ReactNode, useState } from 'react';

export function AddForm({ icon, onAdd }: { icon: ReactNode; onAdd: (title: string) => void }) {
  const [title, setTitle] = useState('');

  function submit(event: FormEvent) {
    event.preventDefault();
    onAdd(title);
    setTitle('');
  }

  return (
    <form className="add" onSubmit={submit}>
      <span className="field">
        <input value={title} onChange={(event) => setTitle(event.target.value)}
          placeholder="New task" aria-label="New task" enterKeyHint="done" autoComplete="off" />
      </span>
      <button type="submit" className="tile" aria-label="Add task">{icon}</button>
    </form>
  );
}
