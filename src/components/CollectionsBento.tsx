import type { CSSProperties } from 'react';
import { categories, products } from '../data/products';
import { useNavigate } from '../hooks/useNavigate';
import { IconArrow } from './Icons';
import { Reveal } from './Reveal';

/** Mosaïque des six univers : grandes images, survol lumineux, un clic pour filtrer la boutique. */
export function CollectionsBento() {
  const navigate = useNavigate();
  return (
    <section id="collections" className="section bento" aria-label="Collections">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">Les collections</p>
            <h2 className="display">
              Une pièce pour chaque <em className="gold-text gold-text--dark">instant</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="section-head__aside">
            <p>
              Des essentiels à porter tous les jours aux parures de cérémonie, et désormais nos montres. Choisissez un
              univers, nous vous montrons tout.
            </p>
          </Reveal>
        </div>

        <div className="bento__grid">
          {categories.map((c, i) => {
            const count = products.filter((p) => p.category === c.id).length;
            return (
              <Reveal key={c.id} variant="mask" delay={i * 80} className={`tile tile--${c.id}`}>
                <a
                  href={c.id === 'montres' ? '#montres' : '#boutique'}
                  data-cursor="Découvrir"
                  onClick={(e) => {
                    e.preventDefault();
                    if (c.id === 'montres') navigate('montres');
                    else navigate('boutique', c.id);
                  }}
                  style={{ '--i': i } as CSSProperties}
                >
                  <img
                    src={c.image}
                    srcSet={`${c.image.replace('.jpg', '-sm.jpg')} 800w, ${c.image} 1300w`}
                    sizes={c.id === 'colliers' || c.id === 'parures' ? '(min-width: 900px) 62vw, 100vw' : '(min-width: 900px) 31vw, 50vw'}
                    alt=""
                    loading="lazy"
                  />
                  <span className="tile__shade" />
                  <span className="tile__body">
                    <span className="tile__num">0{i + 1}</span>
                    <span className="tile__name">{c.name}</span>
                    <span className="tile__meta">
                      {c.caption} · {count} modèles
                    </span>
                    <span className="tile__cta">
                      Découvrir <IconArrow />
                    </span>
                  </span>
                  {c.id === 'montres' && <span className="tile__badge">Nouveau</span>}
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
