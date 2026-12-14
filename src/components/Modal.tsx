import { type MouseEvent, type ReactNode, useEffect, useRef } from 'react';

interface Props {
  title: string;
  label?: string;
  closeIcon: ReactNode;
  onClose: () => void;
  /** Given a function that closes the dialog. */
  children: (close: () => void) => ReactNode;
}

export function Modal({ title, label = title, closeIcon, onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  // Closing the dialog itself returns focus to the button that opened it.
  const close = () => dialog.current?.close();
  // A tap outside the panel lands on the dialog itself.
  const closeOutside = (event: MouseEvent) => event.target === event.currentTarget && close();

  return (
    <dialog ref={dialog} className="modal" aria-label={label} onClose={onClose} onClick={closeOutside}>
      <div className="panel">
        <div className="modal-head">
          <h2>{title}</h2>
          <button type="button" className="tile" aria-label="Close" onClick={close}>{closeIcon}</button>
        </div>
        {children(close)}
      </div>
    </dialog>
  );
}
