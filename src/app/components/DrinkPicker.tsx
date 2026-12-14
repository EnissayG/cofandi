import { useRef, useState, type KeyboardEvent } from 'react';
import { asset } from '../utils/asset';
import { useI18n } from '../../i18n/I18nProvider';

const photos = [
  'drinks/classiques.png',
  'drinks/matcha.png',
  'drinks/cafe-glace.png',
  'drinks/rafraichissements.png',
  'drinks/petillantes.png',
] as const;

export function DrinkPicker() {
  const { messages, t } = useI18n();
  const categories = messages.machinesPage.drinks;
  const [index, setIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = categories[index];

  const move = (event: KeyboardEvent<HTMLButtonElement>, from: number) => {
    const last = categories.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = from === last ? 0 : from + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = from === 0 ? last : from - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="drink-picker">
      <div className="drink-picker-grid" role="tablist" aria-label={t('machinesPage.drinksTitle')}>
        {categories.map((category, i) => {
          const active = i === index;
          return (
            <button
              key={category.title}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              id={`drink-tab-${i}`}
              type="button"
              role="tab"
              className="drink-picker-tab"
              aria-selected={active}
              aria-controls="drink-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(event) => move(event, i)}
            >
              <span className="drink-picker-photo">
                <img src={asset(photos[i])} alt="" width={900} height={1125} decoding="async" />
              </span>
              <span className="drink-picker-name">{category.title}</span>
            </button>
          );
        })}
      </div>

      {selected ? (
        <section
          id="drink-panel"
          role="tabpanel"
          aria-labelledby={`drink-tab-${index}`}
          className="drink-picker-panel"
        >
          <h3 className="drink-picker-label">{selected.title}</h3>
          <ul className="drink-picker-drinks" key={selected.title}>
            {selected.products.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          {selected.note ? <p className="drink-note">{selected.note}</p> : null}
        </section>
      ) : null}
    </div>
  );
}
