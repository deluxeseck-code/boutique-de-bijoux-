import type { CSSProperties } from 'react';
import { categories } from '../data/products';
import { watchFile } from '../data/watches';
import { useNavigate } from '../hooks/useNavigate';
import { Reveal } from './Reveal';

/** Raccourcis ronds façon « stories » : l'accès le plus simple à chaque univers. */
export function Stories() {
  const navigate = useNavigate();
  const items = [
    { id: 'new', label: 'Nouveautés', image: '/images/p-croissant.jpg', badge: undefined as string | undefined, go: () => navigate('nouveautes') },
    ...categories.map((c) => ({
      id: c.id,
      label: c.name,
      image: c.id === 'montres' ? watchFile('signature-detail') : c.image,
      badge: c.id === 'montres' ? 'Nouveau' : undefined,
      go: () => (c.id === 'montres' ? navigate('montres') : navigate('boutique', c.id)),
    })),
  ];

  return (
    <section className="stories" aria-label="Explorer par univers">
      <Reveal className="container stories__head">
        <p className="eyebrow">Explorer</p>
        <p className="stories__title">
          Que cherchez-vous <em className="gold-text gold-text--dark">aujourd’hui</em> ?
        </p>
      </Reveal>
      <Reveal variant="fade" className="stories__track">
        {items.map((s, i) => (
          <button key={s.id} className="story" onClick={s.go} style={{ '--i': i } as CSSProperties} data-cursor="Voir">
            <span className="story__ring">
              <span className="story__img">
                <img src={s.image} alt="" loading="lazy" />
              </span>
            </span>
            <span className="story__label">{s.label}</span>
            {s.badge && <span className="story__badge">{s.badge}</span>}
          </button>
        ))}
      </Reveal>
    </section>
  );
}
