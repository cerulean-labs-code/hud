import { type CSSProperties, useEffect, useState } from 'react';

const RESET_MS = 1350;

/**
 * A click starts a fill animation, and onReset runs when it finishes. A second
 * click before then cancels, to guard against stray taps.
 */
export function ResetButton({ onReset }: { onReset: () => void }) {
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    if (!resetting) return;
    const timer = setTimeout(() => {
      setResetting(false);
      onReset();
    }, RESET_MS);
    return () => clearTimeout(timer);
  }, [resetting, onReset]);

  return (
    <button type="button" className="reset" data-resetting={resetting}
      style={{ '--reset-time': `${RESET_MS}ms` } as CSSProperties}
      onClick={() => setResetting((value) => !value)}>
      {/* Both labels take up space, so the button keeps one width. */}
      <span className="reset-label">
        <span aria-hidden={resetting}>Reset</span>
        <span aria-hidden={!resetting}>Cancel</span>
      </span>
    </button>
  );
}
