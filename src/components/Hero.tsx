import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useNavigate } from '../hooks/useNavigate';
import { gsap, prefersReducedMotion } from '../motion/smooth';
import { SplitChars } from '../motion/SplitText';
import { INTRO_DONE, isIntroDone } from './Preloader';
import { IconArrow } from './Icons';

export function Hero() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const go = () => setReady(true);
    if (isIntroDone()) go();
    window.addEventListener(INTRO_DONE, go);
    // Filet de sécurité si l'événement a déjà été émis.
    const t = window.setTimeout(go, 2200);
    return () => {
      window.removeEventListener(INTRO_DONE, go);
      window.clearTimeout(t);
    };
  }, []);

  // Profondeur au défilement + léger mouvement à la souris.
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      tl.to('.hero__img-wrap', { yPercent: 18, scale: 1.08, ease: 'none' }, 0)
        .to('.hero__inset-depth', { yPercent: -45, ease: 'none' }, 0)
        .to('.hero__content', { y: -120, opacity: 0, ease: 'none' }, 0)
        .to('.hero__veil', { opacity: 0.6, ease: 'none' }, 0);
    }, el);

    const fine = window.matchMedia('(pointer: fine)').matches;
    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      gsap.to(el.querySelector('.hero__inset-tilt'), { x: x * 28, y: y * 22, rotate: x * 2, duration: 1.2, ease: 'power3.out' });
      gsap.to(el.querySelector('.hero__img-move'), { x: x * -14, y: y * -10, duration: 1.6, ease: 'power3.out' });
    };
    if (fine) el.addEventListener('mousemove', onMove);
    return () => {
      ctx.revert();
      el.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section id="top" ref={root} className={`hero ${ready ? 'is-ready' : ''}`} aria-label="Nouvelle collection">
      <div className="hero__media">
        <div className="hero__frame">
          <div className="hero__img-wrap">
            <div className="hero__img-move">
              <img
                className="hero__img"
                src="/images/hero-chaine-or.jpg"
                alt="Femme portant un collier maille dorée et un bracelet assorti sur une robe noire"
                fetchPriority="high"
              />
            </div>
          </div>
          <div className="hero__veil" />
        </div>
        <div className="hero__inset-depth">
          <figure className="hero__inset hero__inset-tilt" data-cursor="Voir">
            <button onClick={() => navigate('boutique', 'colliers')} aria-label="Voir les colliers">
              <img src="/images/hero-superpose.jpg" alt="Colliers dorés superposés portés sur une robe satinée" />
            </button>
            <figcaption>Colliers superposés — dès 14 500 F CFA</figcaption>
          </figure>
        </div>
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <p className="eyebrow hero__line" style={{ '--d': '200ms' } as CSSProperties}>
            Nouvelle collection · Lumière d’Or
          </p>
          <h1 className="hero__title">
            <span className="hero__title-row">
              <SplitChars text="L’or," baseDelay={250} step={45} />
            </span>
            <span className="hero__title-row hero__title-italic">
              <SplitChars text="à fleur" baseDelay={420} step={38} />
            </span>
            <span className="hero__title-row hero__title-italic hero__title-indent">
              <SplitChars text="de peau." baseDelay={640} step={38} />
            </span>
          </h1>
          <p className="hero__lead hero__line" style={{ '--d': '900ms' } as CSSProperties}>
            Des bijoux dorés choisis à Dakar pour sublimer votre quotidien, et chacune de vos cérémonies.
          </p>
          <div className="hero__ctas hero__line" style={{ '--d': '1050ms' } as CSSProperties}>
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
