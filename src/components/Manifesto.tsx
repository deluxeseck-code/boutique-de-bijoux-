import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../motion/smooth';
import { brand } from '../data/brand';
import { watchFile } from '../data/watches';

// Mots précédés de « * » : mis en valeur. Jetons « [clé] » : petite image insérée dans la phrase.
const TEXT =
  'Chaque bijou est choisi pour sa *lumière [collier] sa tenue, et la façon dont il *épouse la peau [portrait] Des pièces dorées pour les jours ordinaires [montre] et pour *ceux *qu’on *n’oublie *pas.';

const PICS: Record<string, string> = {
  collier: '/images/p-croissant.jpg',
  portrait: '/images/portrait-creoles.jpg',
  montre: watchFile('signature-detail'),
};

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.classList.add('is-static');
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.manifesto__text', start: 'top 80%', end: 'bottom 50%', scrub: true } });
      tl.fromTo('.manifesto__word', { opacity: 0.14 }, { opacity: 1, stagger: 0.08, ease: 'none' }, 0);
      tl.fromTo('.manifesto__pic', { width: 0 }, { width: '1.9em', stagger: 0.5, ease: 'power2.out', duration: 0.6 }, 0.2);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="manifesto" aria-label="Notre vision">
      <div className="container manifesto__inner">
        <p className="eyebrow">{brand.name} · Manifeste</p>
        <p className="manifesto__text">
          {TEXT.split(' ').map((w, i) => {
            const pic = w.match(/^\[(\w+)\]$/);
            if (pic) {
              return (
                <span key={i} className="manifesto__pic" aria-hidden="true">
                  <img src={PICS[pic[1]]} alt="" loading="lazy" />
                </span>
              );
            }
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
