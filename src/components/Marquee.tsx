import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../motion/smooth';

const WORDS = ['Colliers', 'Bagues', 'Bracelets', 'Boucles d’oreilles', 'Parures', 'Écrin offert', 'Livraison au Sénégal'];

/** Bandeau typographique : défile en continu et change de sens avec le défilement. */
export function Marquee() {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el || prefersReducedMotion()) return;
    const tween = gsap.to(el, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    tween.totalTime(38 * 100); // marge pour pouvoir repartir en arrière
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 300, 4);
        gsap.to(tween, { timeScale: self.direction * (1 + v), duration: 0.4, overwrite: true });
      },
    });
    return () => {
      tween.kill();
      st.kill();
    };
  }, []);

  const items = [...WORDS, ...WORDS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__row" ref={row}>
        {items.map((w, i) => (
          <span key={i} className={`marquee__item ${i % 2 ? 'is-italic' : ''}`}>
            {w}
            <svg viewBox="0 0 20 20" width="14" height="14">
              <path d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4 Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
