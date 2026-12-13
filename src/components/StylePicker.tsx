import type { CSSProperties } from 'react';
import type { Theme } from '../themes/types';

interface Props {
  themes: Theme[];
  selected: Theme;
  onSelect: (theme: Theme) => void;
}

export function StylePicker({ themes, selected, onSelect }: Props) {
  return (
    <div className="page">
      <section className="panel" role="radiogroup" aria-label="Theme">
        {themes.map((theme) => (
          <button key={theme.id} type="button" className="option" role="radio"
            aria-checked={theme.id === selected.id} onClick={() => onSelect(theme)}>
            <span className="swatch" aria-hidden="true"
              style={{ '--swatch-bg': theme.swatch[0], '--swatch-accent': theme.swatch[1] } as CSSProperties} />
            {theme.name}
          </button>
        ))}
      </section>
    </div>
  );
}
