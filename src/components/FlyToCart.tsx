import { useEffect } from 'react';
import { prefersReducedMotion } from '../motion/smooth';

/**
 * Effet « vol vers le panier » : une vignette du bijou part de l'image cliquée
 * et file, en arc, jusqu'à l'icône du panier.
 */
export function FlyToCart() {
  useEffect(() => {
    const onFly = (e: Event) => {
      if (prefersReducedMotion()) return;
      const { src, rect } = (e as CustomEvent<{ src: string; rect: DOMRect }>).detail;
      const mobile = window.matchMedia('(max-width: 1023px)').matches;
      const target =
        (mobile ? document.querySelector('[data-cart-target-mobile]') : null) ?? document.querySelector('[data-cart-target]');
      if (!target) return;
      const t = target.getBoundingClientRect();
      if (t.width === 0) return;

      const size = Math.min(rect.width, rect.height, 220);
      const startX = rect.left + rect.width / 2 - size / 2;
      const startY = rect.top + rect.height / 2 - size / 2;
      const endX = t.left + t.width / 2 - size / 2;
      const endY = t.top + t.height / 2 - size / 2;

      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.className = 'fly-thumb';
      Object.assign(img.style, { width: `${size}px`, height: `${size}px`, left: `${startX}px`, top: `${startY}px` });
      document.body.appendChild(img);

      const midX = (startX + endX) / 2;
      const midY = Math.min(startY, endY) - 140;
      const anim = img.animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 1, borderRadius: '6px' },
          { transform: `translate(${midX - startX}px, ${midY - startY}px) scale(0.55)`, opacity: 1, borderRadius: '50%', offset: 0.45 },
          { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.08)`, opacity: 0.4, borderRadius: '50%' },
        ],
        { duration: 900, easing: 'cubic-bezier(0.55, 0, 0.3, 1)' },
      );
      anim.onfinish = () => {
        img.remove();
        target.classList.add('is-catch');
        window.setTimeout(() => target.classList.remove('is-catch'), 500);
      };
    };
    window.addEventListener('bally:fly', onFly);
    return () => window.removeEventListener('bally:fly', onFly);
  }, []);
  return null;
}
