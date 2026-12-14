import { type FormEvent, type ReactNode, useState } from 'react';

interface Props {
  label: string;
  buttonLabel: string;
  icon: ReactNode;
  onAdd: (title: string) => void;
}

export function AddForm({ label, buttonLabel, icon, onAdd }: Props) {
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
          placeholder={label} aria-label={label} enterKeyHint="done" autoComplete="off" />
      </span>
      <button type="submit" className="tile" aria-label={buttonLabel}>{icon}</button>
    </form>
  );
}
