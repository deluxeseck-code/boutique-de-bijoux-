import { useEffect, useRef, useState } from 'react';
import { categories, products } from '../data/products';
import { useNavigate } from '../hooks/useNavigate';
import { gsap } from '../motion/smooth';
import { IconArrow } from './Icons';

/**
 * Collections : sur ordinateur, la section se fige et les cartes défilent horizontalement
 * au rythme du défilement vertical. Sur mobile, simple carrousel à glisser.
 */
export function CollectionsRail() {
  const navigate = useNavigate();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => tr.scrollWidth - window.innerWidth;
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const bar = el.querySelector<HTMLElement>('.rail__progress span');
            if (bar) bar.style.transform = `scaleX(${self.progress})`;
            setIndex(Math.min(categories.length - 1, Math.floor(self.progress * categories.length)));
          },
        },
      });
      // Léger décalage des images à l'intérieur des cartes (effet de profondeur).
      gsap.utils.toArray<HTMLElement>('.rail-card__img', el).forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -5 },
          { xPercent: 5, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="collections" ref={root} className="rail" aria-label="Collections">
      <div className="rail__track" ref={track}>
        <div className="rail__intro">
          <p className="eyebrow">Les collections</p>
          <h2 className="display">
            Une pièce
            <br />
            pour chaque <em>instant</em>
          </h2>
          <p className="rail__lead">
            Des essentiels à porter tous les jours aux parures de cérémonie. Faites défiler pour découvrir nos cinq
            univers.
          </p>
          <span className="rail__hint" aria-hidden="true">
            <IconArrow /> <span className="rail__hint-desk">Défiler</span><span className="rail__hint-touch">Faites glisser</span>
          </span>
        </div>

        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length;
          return (
            <a
              key={c.id}
              href="#boutique"
              className={`rail-card rail-card--${i % 2 ? 'low' : 'high'}`}
              data-cursor="Découvrir"
              onClick={(e) => {
                e.preventDefault();
                navigate('boutique', c.id);
              }}
            >
              <div className="rail-card__media">
                <img className="rail-card__img" src={c.image} alt="" loading="lazy" />
              </div>
              <div className="rail-card__body">
                <span className="rail-card__num">0{i + 1}</span>
                <div>
                  <h3>{c.name}</h3>
                  <p>
                    {c.caption} · {count} modèles
                  </p>
                </div>
                <IconArrow className="rail-card__arrow" />
              </div>
            </a>
          );
        })}

        <div className="rail__outro">
          <p className="display">
            Toute la <em>boutique</em>
          </p>
          <button className="btn btn--dark" onClick={() => navigate('boutique')}>
            Voir les {products.length} bijoux <IconArrow />
          </button>
        </div>
      </div>

      <div className="rail__footer container" aria-hidden="true">
        <span className="rail__count">
          {String(index + 1).padStart(2, '0')} <i>/</i> 0{categories.length}
        </span>
        <span className="rail__progress">
          <span />
        </span>
        <span className="rail__name">{categories[index].name}</span>
      </div>
    </section>
  );
}
