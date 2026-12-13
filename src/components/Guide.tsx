import type { Theme } from '../themes/types';

export function Guide({ icons }: { icons: Theme['icons'] }) {
  const tile = (icon: Theme['icons'][keyof Theme['icons']]) => <span className="tile">{icon}</span>;

  return (
    <div className="page">
      <section className="panel">
        <h2>Your day</h2>
        <p>The main screen is today’s checklist. Tap a task to mark it done, and tap it again to undo.</p>
        <p>One-off tasks sit above the line, newest first. Routines sit below it.</p>
      </section>

      <section className="panel">
        <h2>Editing</h2>
        <p>{tile(icons.edit)} opens the edit screen, which shows every task.</p>
        <p>{tile(icons.add)} adds what you typed as a one-off task for today.</p>
        <p>{tile(icons.remove)} deletes a task for good. There is no undo.</p>
        <p>{tile(icons.copy)} copies all your tasks as plain text.</p>
        <p>{tile(icons.style)} changes the look of the app.</p>
      </section>

      <section className="panel">
        <h2>Routines</h2>
        <p>Save your regular chores as routines so you don’t have to retype them.</p>
        <p>{tile(icons.toLibrary)} saves a one-off task as a routine.</p>
        <p>{tile(icons.fromLibrary)} turns a routine back into a one-off.</p>
        <p>On the edit screen, tap a routine to switch it on or off for today. Faded routines are off.</p>
      </section>

      <section className="panel">
        <h2>New day</h2>
        <p>On the edit screen, press and hold “Hold to reset”.</p>
        <p>Finished one-off tasks are removed and everything else is unchecked. Unfinished one-offs stay, and routines stay on or off as you left them.</p>
      </section>

      <section className="panel">
        <h2>Your data</h2>
        <p>Tasks are saved only on this device. Clearing your browser’s site data erases them.</p>
      </section>

      <section className="panel">
        <h2>About</h2>
        <p>This app was created by Dave Berzack. I hope you enjoy using it!</p>
      </section>

      <p className="copyright">© 2026 Dave Berzack</p>
    </div>
  );
}
