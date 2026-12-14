import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const SLIDE_MS = 450;

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The rows of the list, leaving out the copies that are sliding out. */
const rowsIn = (list: Element) =>
  [...list.querySelectorAll<HTMLElement>(':scope > .row:not([data-ghost])')];

/**
 * Applies an update that moves one row. A copy left in the old place shrinks to
 * nothing while the row grows in its new one, so the rows between slide across.
 * Returns a function that ends the slide early, if there is one.
 */
function slide(id: string, update: () => void) {
  const row = document.querySelector<HTMLElement>(`.row[data-id="${id}"]:not([data-ghost])`);
  const list = row?.parentElement;
  if (!row || !list) {
    update();
    return;
  }
  const from = rowsIn(list).indexOf(row);
  const focused = document.activeElement;

  flushSync(update);

  const rows = rowsIn(list);
  if (rows.indexOf(row) === from) return;
  // Moving a row in the page restarts its theme's entrance animation, so skip to the end of it.
  const settle = (element: Element) => element.getAnimations()
    .forEach((animation) => animation instanceof CSSAnimation && animation.finish());
  rows.forEach(settle);
  if (focused instanceof HTMLElement && row.contains(focused)) focused.focus({ preventScroll: true });
  if (reducedMotion()) return;

  const style = getComputedStyle(row);
  const full = {
    height: `${row.offsetHeight}px`,
    marginTop: style.marginTop,
    marginBottom: style.marginBottom,
    borderTopWidth: style.borderTopWidth,
    borderBottomWidth: style.borderBottomWidth,
  };
  const none = { height: '0px', marginTop: '0px', marginBottom: '0px', borderTopWidth: '0px', borderBottomWidth: '0px' };
  const timing = { duration: SLIDE_MS, easing: 'ease-in-out' };

  const ghost = row.cloneNode(true) as HTMLElement;
  ghost.dataset.ghost = '';
  ghost.inert = true;
  list.insertBefore(ghost, rows.filter((other) => other !== row)[from] ?? null);
  settle(ghost);

  row.dataset.sliding = '';
  const grow = row.animate([none, full], timing);
  const shrink = ghost.animate([full, none], { ...timing, fill: 'forwards' });
  const end = () => {
    grow.cancel();
    ghost.remove();
    delete row.dataset.sliding;
  };
  shrink.onfinish = end;
  return end;
}

/**
 * Times the move of finished tasks to the bottom of the list. `waiting` holds the
 * tasks just finished, which stay put until their completion animation is over.
 */
export function useSinking(view: string) {
  const [waiting, setWaiting] = useState<ReadonlySet<string>>(new Set());
  const timers = useRef(new Map<string, number>());
  const slides = useRef(new Map<string, () => void>());

  const stopWaiting = (id: string) =>
    setWaiting((ids) => new Set([...ids].filter((other) => other !== id)));

  function move(id: string, update: () => void) {
    slides.current.get(id)?.();
    const end = slide(id, update);
    if (end) slides.current.set(id, end);
  }

  function cancelTimer(id: string) {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
  }

  // On leaving a screen, anything still waiting or moving goes straight to its place.
  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
    slides.current.forEach((end) => end());
    slides.current.clear();
    setWaiting(new Set());
  }, [view]);

  return {
    waiting,
    /** Call to mark a task done: it moves after `delay`. */
    finish(id: string, delay: number, update: () => void, onMove: () => void) {
      cancelTimer(id);
      setWaiting((ids) => new Set(ids).add(id));
      update();
      timers.current.set(id, window.setTimeout(() => {
        timers.current.delete(id);
        move(id, () => {
          stopWaiting(id);
          onMove();
        });
      }, reducedMotion() ? Math.min(delay, 400) : delay));
    },
    /** Call to mark a task not done: it moves back at once. */
    undo(id: string, update: () => void) {
      cancelTimer(id);
      move(id, () => {
        stopWaiting(id);
        update();
      });
    },
  };
}
