import type { CSSProperties } from 'react';
import type { Theme } from '../themes/types';

interface Props {
  themes: Theme[];
  selected: Theme;
  onSelect: (theme: Theme) => void;
  hideHeader: boolean;
  onHideHeader: (hide: boolean) => void;
}

export function StylePicker({ themes, selected, onSelect, hideHeader, onHideHeader }: Props) {
  return (
    <div className="page">
      <section className="panel">
        <button type="button" className="toggle" role="switch" aria-checked={hideHeader}
          onClick={() => onHideHeader(!hideHeader)}>
          Hide header
          <span className="track" aria-hidden="true" />
        </button>
      </section>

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
