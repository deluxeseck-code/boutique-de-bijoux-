import { useShop } from '../context/ShopContext';
import { formatPrice } from '../data/brand';
import { bestSellers } from '../data/products';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';
import { IconArrow } from './Icons';

export function BestSellers() {
  const { openProduct } = useShop();
  const [feature, ...rest] = [...bestSellers].sort((a, b) => b.price - a.price);

  return (
    <section id="best-sellers" className="section bestsellers">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">Meilleures ventes</p>
            <h2 className="display">
              Les pièces <em>qu’on s’arrache</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="section-head__aside">
            <p>Les bijoux les plus commandés ce mois-ci, plébiscités pour leur éclat et leur tenue.</p>
          </Reveal>
        </div>

        <div className="bestsellers__layout">
          <Reveal variant="mask" className="feature">
            <button className="feature__media" data-cursor="Voir" onClick={() => openProduct(feature.id)} aria-label={`Voir ${feature.name}`}>
              <img src={feature.images[0]} alt={feature.name} loading="lazy" style={feature.focus ? { objectPosition: feature.focus } : undefined} />
            </button>
            <div className="feature__body">
              <span className="feature__rank">N° 1</span>
              <div>
                <h3>{feature.name}</h3>
                <p>{feature.short}</p>
              </div>
              <button className="link-underline link-underline--light" onClick={() => openProduct(feature.id)}>
                {formatPrice(feature.price)} <IconArrow />
              </button>
            </div>
          </Reveal>

          <div className="bestsellers__grid">
            {rest.slice(0, 6).map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 100} className="bestsellers__item">
                <span className="bestsellers__rank">N° {i + 2}</span>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
