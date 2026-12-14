import type { Theme } from '../themes/types';

export function Guide({ icons }: { icons: Theme['icons'] }) {
  const tile = (icon: Theme['icons'][keyof Theme['icons']]) => <span className="tile">{icon}</span>;

  return (
    <div className="page">
      <section className="panel">
        <h2>Your day</h2>
        <p>The main screen is today’s checklist. Tap a task to mark it done, and tap it again to undo. Finished tasks move to the bottom.</p>
        <p>Routines are marked with three lines on the right.</p>
      </section>

      <section className="panel">
        <h2>Editing</h2>
        <p>{tile(icons.edit)} opens the edit screen, which shows every task.</p>
        <p>{tile(icons.add)} adds what you typed to the top of the list, as a one-off task for today.</p>
        <p>Tap a task to hide it from today’s list, and tap it again to bring it back. Highlighted tasks are on today’s list.</p>
        <p>{tile(icons.moveUp)} and {tile(icons.moveDown)} move a task up or down.</p>
        <p>{tile(icons.remove)} deletes a task for good. There is no undo.</p>
        <p>{tile(icons.copy)} copies all your tasks as plain text.</p>
        <p>{tile(icons.style)} changes the look of the app. You can also hide the header on the main screen there; then tap the divider line to edit.</p>
      </section>

      <section className="panel">
        <h2>Categories</h2>
        <p>After adding a task you can put it in a category, or make a new one.</p>
        <p>On the edit screen, tap a category’s name to open or close it. Moving a task past the end of a category takes it into the next one.</p>
        <p>Categories can be moved up and down too. The bottom one has a delete button instead, and its tasks go to “None”.</p>
        <p>The main screen lists tasks in the same order, without the names.</p>
      </section>

      <section className="panel">
        <h2>Routines</h2>
        <p>Save your regular chores as routines so you don’t have to retype them.</p>
        <p>{tile(icons.bookmark)} saves a one-off task as a routine.</p>
        <p>{tile(icons.bookmarked)} marks a routine. Tap it to turn it back into a one-off.</p>
      </section>

      <section className="panel">
        <h2>New day</h2>
        <p>On the edit screen, tap “Reset”. Tap it again while it fills to cancel.</p>
        <p>Finished one-off tasks are removed and everything else is unchecked. Unfinished one-offs stay, and tasks stay shown or hidden as you left them.</p>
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
