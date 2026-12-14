import type { ComponentType, ReactNode } from 'react';

export interface Theme {
  /** Sets data-theme on <html>; the theme's CSS is scoped to it. */
  id: string;
  /** Shown in the style picker. */
  name: string;
  /** Background and accent colors, previewed in the style picker. */
  swatch: [string, string];
  /** Color of the Android status bar. */
  themeColor: string;
  icons: {
    /** The category button, without and with a category. CSS fills an outline icon when set. */
    tag: ReactNode;
    tagged: ReactNode;
    /** The filter button, showing everything and filtering some out. CSS fills an outline icon. */
    filter: ReactNode;
    filtered: ReactNode;
    /** Moves a task down the list. */
    moveDown: ReactNode;
    /** The routine button, off and on. CSS fills an outline icon when on. */
    bookmark: ReactNode;
    bookmarked: ReactNode;
    add: ReactNode;
    remove: ReactNode;
    edit: ReactNode;
    back: ReactNode;
    help: ReactNode;
    /** The export button, and its brief confirmation. */
    copy: ReactNode;
    copied: ReactNode;
    style: ReactNode;
  };
  /** How long the completion animation runs, in ms, before the finished row moves down. */
  completeMs: number;
  /** Optional effect drawn over a row at the moment it is marked done. */
  CompleteEffect?: ComponentType;
  /** Optional decorative layer drawn behind the app (rain, embers and so on). */
  Effects?: ComponentType;
}
