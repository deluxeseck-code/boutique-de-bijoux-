import type { CSSProperties } from 'react';
import { useMemo, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { categories, products } from '../data/products';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

type Sort = 'featured' | 'asc' | 'desc' | 'new';

export function Shop() {
  const { filter, setFilter } = useShop();
  const [sort, setSort] = useState<Sort>('featured');

  const chips = [
    { id: 'all' as const, label: 'Tout', count: products.length },
    { id: 'new' as const, label: 'Nouveautés', count: products.filter((p) => p.isNew).length },
    ...categories.map((c) => ({ id: c.id, label: c.name, count: products.filter((p) => p.category === c.id).length })),
  ];

  const list = useMemo(() => {
    let l = products.filter((p) => (filter === 'all' ? true : filter === 'new' ? p.isNew : p.category === filter));
    if (sort === 'asc') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'desc') l = [...l].sort((a, b) => b.price - a.price);
    if (sort === 'new') l = [...l].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return l;
  }, [filter, sort]);

  return (
    <section id="boutique" className="section shop">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">La boutique</p>
            <h2 className="display">
              Nos bijoux, <em>choisis un à un</em>
            </h2>
          </Reveal>
        </div>

        <div className="shop__toolbar">
          <div className="chips" role="tablist" aria-label="Filtrer par catégorie">
            {chips.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={filter === c.id}
                className={`chip ${filter === c.id ? 'is-active' : ''}`}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
                <sup>{c.count}</sup>
              </button>
            ))}
          </div>
          <label className="select">
            <span className="visually-hidden">Trier</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="featured">Sélection</option>
              <option value="new">Nouveautés d’abord</option>
              <option value="asc">Prix croissant</option>
              <option value="desc">Prix décroissant</option>
            </select>
          </label>
        </div>

        <p className="shop__count" aria-live="polite">
          {list.length} bijou{list.length > 1 ? 'x' : ''}
        </p>

        <div className="product-grid" key={`${filter}-${sort}`}>
          {list.map((p, i) => (
            <div key={p.id} className="product-grid__item" style={{ '--i': Math.min(i, 8) } as CSSProperties}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
