import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../motion/smooth';
import { brand } from '../data/brand';

// Les mots précédés de « * » sont mis en valeur (italique doré).
const TEXT =
  'Chaque bijou est choisi pour sa *lumière, sa tenue et la façon dont il *épouse la peau. Des pièces dorées pour les jours ordinaires, et pour *ceux *qu’on *n’oublie *pas.';

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.manifesto__word',
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: '.manifesto__text', start: 'top 78%', end: 'bottom 45%', scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="manifesto" aria-label="Notre vision">
      <div className="container manifesto__inner">
        <p className="eyebrow">{brand.name} · Manifeste</p>
        <p className="manifesto__text">
          {TEXT.split(' ').map((w, i) => {
            const accent = w.startsWith('*');
            return (
              <span key={i} className={`manifesto__word ${accent ? 'is-accent' : ''}`}>
                {accent ? w.slice(1) : w}{' '}
              </span>
            );
          })}
        </p>
        <div className="manifesto__sign">
          <span className="manifesto__rule" />
          <span>Dakar, depuis la première pièce</span>
        </div>
      </div>
    </section>
  );
}
