import { arcade } from './arcade';
import { bling } from './bling';
import { cyberpunk } from './cyberpunk';
import { dojo } from './dojo';
import { noir } from './noir';
import { quest } from './quest';
import { sunset } from './sunset';
import type { Theme } from './types';
import { dark, vanilla } from './vanilla';

/** Every selectable skin. The first is the default. */
export const themes: Theme[] = [cyberpunk, vanilla, dark, quest, arcade, noir, dojo, bling, sunset];

const STORAGE_KEY = 'hud-theme';

export const loadTheme = () =>
  themes.find((theme) => theme.id === localStorage.getItem(STORAGE_KEY)) ?? themes[0];

export const saveTheme = (theme: Theme) => localStorage.setItem(STORAGE_KEY, theme.id);
