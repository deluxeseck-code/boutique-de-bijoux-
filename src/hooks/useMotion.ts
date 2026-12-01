import { useEffect } from 'react';
import { ScrollTrigger, initSmoothScroll } from '../motion/smooth';

/** Initialise le défilement fluide et recalcule les animations quand la hauteur de page change. */
export function useMotion() {
  useEffect(() => {
    const stop = initSmoothScroll();
    let t = 0;
    const refresh = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('load', refresh);
      window.clearTimeout(t);
      stop();
    };
  }, []);
}
