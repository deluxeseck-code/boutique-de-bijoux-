import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from '../hooks/useNavigate';
import { IconArrow } from './Icons';

export function Hero() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section id="top" className={`hero ${ready ? 'is-ready' : ''}`} aria-label="Nouvelle collection">
      <div className="hero__media">
        <div className="hero__frame">
          <img
            className="hero__img"
            src="/images/hero-chaine-or.jpg"
            alt="Femme portant un collier maille dorée et un bracelet assorti sur une robe noire"
            fetchPriority="high"
          />
        </div>
        <figure className="hero__inset">
          <img src="/images/hero-superpose.jpg" alt="Colliers dorés superposés portés sur une robe satinée" />
          <figcaption>Colliers superposés — à partir de 14 500 F CFA</figcaption>
        </figure>
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <p className="eyebrow hero__line" style={{ '--d': '0ms' } as CSSProperties}>
            Nouvelle collection · Lumière d’Or
          </p>
          <h1 className="hero__title">
            <span className="hero__line" style={{ '--d': '120ms' } as CSSProperties}>L’or,</span>
            <span className="hero__line hero__title-italic" style={{ '--d': '220ms' } as CSSProperties}>
              à fleur <span className="br">de peau.</span>
            </span>
          </h1>
          <p className="hero__lead hero__line" style={{ '--d': '360ms' } as CSSProperties}>
            Des bijoux dorés choisis à Dakar pour sublimer votre quotidien, et chacune de vos cérémonies.
          </p>
          <div className="hero__ctas hero__line" style={{ '--d': '480ms' } as CSSProperties}>
            <button className="btn btn--light" onClick={() => navigate('boutique')}>
              Découvrir la collection
              <IconArrow />
            </button>
            <button className="link-underline link-underline--light" onClick={() => navigate('best-sellers')}>
              Meilleures ventes
            </button>
          </div>
        </div>
      </div>

      <div className="hero__meta container" aria-hidden="true">
        <span>Dakar — Sénégal</span>
        <span className="hero__scroll">
          <i />
          Défiler
        </span>
      </div>
    </section>
  );
}
