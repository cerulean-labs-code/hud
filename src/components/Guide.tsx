import type { Theme } from '../themes/types';

export function Guide({ icons }: { icons: Theme['icons'] }) {
  const tile = (icon: Theme['icons'][keyof Theme['icons']]) => <span className="tile">{icon}</span>;

  return (
    <div className="page">
      <section className="panel">
        <h2>Your day</h2>
        <p>The main screen is today’s checklist. Tap a task to mark it done, and tap it again to undo.</p>
        <p>One-off tasks sit above the line, newest first. Library tasks sit below it.</p>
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
        <h2>Library</h2>
        <p>Keep your regular chores in the library so you don’t have to retype them.</p>
        <p>{tile(icons.toLibrary)} saves a one-off task to the library.</p>
        <p>{tile(icons.fromLibrary)} turns a library task back into a one-off.</p>
        <p>On the edit screen, tap a library task to switch it on or off for today. Faded tasks are off.</p>
      </section>

      <section className="panel">
        <h2>New day</h2>
        <p>On the edit screen, press and hold “Hold to reset”.</p>
        <p>Finished one-off tasks are removed and everything else is unchecked. Unfinished one-offs stay, and library tasks stay on or off as you left them.</p>
      </section>

      <section className="panel">
        <h2>Your data</h2>
        <p>Tasks are saved only on this device. Clearing your browser’s site data erases them.</p>
      </section>
    </div>
  );
}
