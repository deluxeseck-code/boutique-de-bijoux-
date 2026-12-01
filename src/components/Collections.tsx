import { categories, products } from '../data/products';
import { useNavigate } from '../hooks/useNavigate';
import { Reveal } from './Reveal';
import { IconArrow } from './Icons';

export function Collections() {
  const navigate = useNavigate();
  return (
    <section id="collections" className="section collections">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">Les collections</p>
            <h2 className="display">
              Une pièce pour chaque <em>instant</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="section-head__aside">
            <p>
              Des essentiels à porter tous les jours aux parures de cérémonie, chaque bijou est sélectionné pour sa
              tenue, sa lumière et son confort.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="collections__track container">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length;
          return (
            <Reveal key={c.id} delay={i * 90} className={`collection-card collection-card--${i + 1}`}>
              <a
                href="#boutique"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('boutique', c.id);
                }}
                aria-label={`Voir la collection ${c.name}`}
              >
                <div className="collection-card__media img-reveal">
                  <img src={c.image} alt="" loading="lazy" />
                </div>
                <div className="collection-card__body">
                  <span className="collection-card__index">0{i + 1}</span>
                  <h3>{c.name}</h3>
                  <p>
                    {c.caption} · {count} modèles
                  </p>
                  <span className="collection-card__cta">
                    Découvrir <IconArrow />
                  </span>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
