import type { ComponentType, ReactNode } from 'react';

export interface Theme {
  /** Sets data-theme on <html>; the theme's CSS is scoped to it. */
  id: string;
  /** Color of the Android status bar. */
  themeColor: string;
  icons: {
    /** Moves a one-off task down into the library. */
    toLibrary: ReactNode;
    /** Moves a library task up to the one-off tasks. */
    fromLibrary: ReactNode;
    add: ReactNode;
    remove: ReactNode;
    edit: ReactNode;
    back: ReactNode;
  };
  /** Optional effect drawn over a row at the moment it is marked done. */
  CompleteEffect?: ComponentType;
  /** Optional decorative layer drawn behind the app (rain, embers and so on). */
  Effects?: ComponentType;
}
