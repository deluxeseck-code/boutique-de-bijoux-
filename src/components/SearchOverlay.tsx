import { useEffect, useMemo, useRef, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../data/brand';
import { categories, categoryName, products } from '../data/products';
import { useNavigate } from '../hooks/useNavigate';
import { IconClose, IconSearch } from './Icons';
import { inertProps } from './inert';

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const POPULAR = ['Créoles', 'Perle', 'Jonc', 'Cœur', 'Parure'];

export function SearchOverlay() {
  const { panel, openPanel, openProduct } = useShop();
  const navigate = useNavigate();
  const open = panel === 'search';
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) window.setTimeout(() => input.current?.focus(), 80);
  }, [open]);

  const results = useMemo(() => {
    const terms = normalize(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return products.filter((p) => p.isNew).slice(0, 4);
    return products.filter((p) => {
      const hay = normalize(`${p.name} ${categoryName(p.category)} ${p.short} ${p.details.join(' ')}`);
      return terms.every((t) => hay.includes(t));
    });
  }, [q]);

  return (
    <div className={`layer search ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="layer__scrim" onClick={() => openPanel(null)} />
      <div className="search__panel" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Recherche" {...inertProps(open)}>
        <div className="container">
          <div className="search__bar">
            <IconSearch width={22} height={22} />
            <label htmlFor="search-input" className="visually-hidden">
              Rechercher un bijou
            </label>
            <input
              id="search-input"
              ref={input}
              type="search"
              placeholder="Rechercher un bijou, une matière…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              autoComplete="off"
            />
            <button className="icon-btn" onClick={() => openPanel(null)} aria-label="Fermer la recherche">
              <IconClose />
            </button>
          </div>

          <div className="search__suggest">
            <span className="eyebrow">Recherches fréquentes</span>
            {POPULAR.map((t) => (
              <button key={t} className="chip chip--small" onClick={() => setQ(t)}>
                {t}
              </button>
            ))}
            {categories.map((c) => (
              <button key={c.id} className="chip chip--small chip--ghost" onClick={() => navigate('boutique', c.id)}>
                {c.name}
              </button>
            ))}
          </div>

          <p className="search__label" aria-live="polite">
            {q.trim()
              ? `${results.length} résultat${results.length > 1 ? 's' : ''} pour « ${q.trim()} »`
              : 'Nouveautés'}
          </p>

          {results.length ? (
            <ul className="search__results">
              {results.map((p) => (
                <li key={p.id}>
                  <button onClick={() => openProduct(p.id)}>
                    <span className="search__thumb">
                      <img src={p.images[0]} alt="" loading="lazy" style={p.focus ? { objectPosition: p.focus } : undefined} />
                    </span>
                    <span className="search__name">{p.name}</span>
                    <span className="search__meta">
                      {categoryName(p.category)} · {formatPrice(p.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="search__empty">Aucun bijou ne correspond. Essayez « collier », « doré » ou « bague ».</p>
          )}
        </div>
      </div>
    </div>
  );
}
