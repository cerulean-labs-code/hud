import { useEffect, useState } from 'react';
import type { Theme } from '../themes/types';

/** Copies the list, then shows for a moment whether that worked. */
export function ExportButton({ text, icons }: { text: string; icons: Theme['icons'] }) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 1500);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  }

  return (
    <>
      <button type="button" className="chip" aria-label="Copy list to clipboard" disabled={!text}
        onClick={copy}>
        {result === 'copied' ? icons.copied : result === 'failed' ? icons.remove : icons.copy}
      </button>
      <span className="visually-hidden" role="status">
        {result === 'copied' ? 'List copied' : result === 'failed' ? 'Could not copy the list' : ''}
      </span>
    </>
  );
}
