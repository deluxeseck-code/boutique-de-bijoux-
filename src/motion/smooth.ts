import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

/** Défilement fluide (désactivé si l'utilisateur préfère réduire les animations). */
export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {};
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function lockScroll(locked: boolean) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

export function scrollToTarget(target: string | number, offset = 0) {
  const reduce = prefersReducedMotion();
  if (lenis) {
    lenis.scrollTo(target === 'top' ? 0 : (target as string | number), { offset, duration: 1.4 });
    return;
  }
  if (typeof target === 'number' || target === 'top') {
    window.scrollTo({ top: typeof target === 'number' ? target : 0, behavior: reduce ? 'auto' : 'smooth' });
    return;
  }
  const el = document.querySelector(target);
  el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
