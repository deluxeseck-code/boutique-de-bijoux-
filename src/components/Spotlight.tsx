import { useEffect, useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../data/brand';
import { products } from '../data/products';
import { gsap, prefersReducedMotion } from '../motion/smooth';
import { IconArrow } from './Icons';

/** Une image qui s'ouvre jusqu'au plein écran au fil du défilement, pour mettre en scène la pièce phare. */
export function Spotlight() {
  const { openProduct } = useShop();
  const root = useRef<HTMLElement>(null);
  const product = products.find((p) => p.id === 'parure-teranga')!;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.classList.add('is-static');
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
      tl.fromTo('.spotlight__frame', { clipPath: 'inset(22% 28% 22% 28%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo('.spotlight__img', { scale: 1.35 }, { scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
        .fromTo('.spotlight__title-top', { yPercent: 0 }, { yPercent: -120, opacity: 0, ease: 'power1.in', duration: 0.5 }, 0)
        .fromTo('.spotlight__caption', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.75)
        .to({}, { duration: 0.25 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="spotlight" aria-label="Pièce phare">
      <div className="spotlight__sticky">
        <h2 className="spotlight__title-top display" aria-hidden="true">
          Pour vos <em>grands jours</em>
        </h2>
        <div className="spotlight__frame" data-cursor="Voir">
          <button className="spotlight__media" onClick={() => openProduct(product.id)} aria-label={`Voir ${product.name}`}>
            <img className="spotlight__img" src={product.images[0]} alt={product.name} loading="lazy" />
          </button>
          <div className="spotlight__shade" />
        </div>
        <div className="spotlight__caption container">
          <p className="eyebrow eyebrow--gold">La pièce de cérémonie</p>
          <h3>{product.name}</h3>
          <p className="spotlight__desc">{product.description}</p>
          <button className="btn btn--light" onClick={() => openProduct(product.id)}>
            Découvrir · {formatPrice(product.price)} <IconArrow />
          </button>
        </div>
      </div>
    </section>
  );
}
