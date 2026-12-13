import { type CSSProperties, type ReactNode, useEffect, useState } from 'react';

const HOLD_MS = 900;

/** Runs onHold only after a sustained press, to guard against stray taps. */
export function HoldButton({ onHold, children }: { onHold: () => void; children: ReactNode }) {
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    if (!holding) return;
    const timer = setTimeout(() => {
      setHolding(false);
      onHold();
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [holding, onHold]);

  const start = () => setHolding(true);
  const cancel = () => setHolding(false);
  const isPressKey = (key: string) => key === ' ' || key === 'Enter';

  return (
    <button type="button" className="hold" data-holding={holding}
      style={{ '--hold-time': `${HOLD_MS}ms` } as CSSProperties}
      onPointerDown={(event) => event.button === 0 && start()}
      onPointerUp={cancel} onPointerLeave={cancel} onPointerCancel={cancel} onBlur={cancel}
      onKeyDown={(event) => isPressKey(event.key) && !event.repeat && start()}
      onKeyUp={(event) => isPressKey(event.key) && cancel()}
      onContextMenu={(event) => event.preventDefault()}>
      <span>{children}</span>
    </button>
  );
}
