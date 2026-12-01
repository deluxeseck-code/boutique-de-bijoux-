import { useEffect, useRef, useState } from 'react';

/**
 * Curseur d'accompagnement (souris uniquement) : un anneau qui suit le pointeur avec inertie
 * et affiche une étiquette (« Voir », « Découvrir »…) au-dessus des éléments marqués data-cursor.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!mq.matches) return;
    setEnabled(true);
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;
    let visible = false;

    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        cx = x;
        cy = y;
        ring.current?.classList.add('is-visible');
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor], a, button, input, select, label');
      const text = target?.dataset.cursor ?? '';
      setLabel((prev) => (prev === text ? prev : text));
      ring.current?.classList.toggle('is-hover', !!target && !text);
    };
    const onLeave = () => {
      visible = false;
      ring.current?.classList.remove('is-visible');
    };
    const onDown = () => ring.current?.classList.add('is-down');
    const onUp = () => ring.current?.classList.remove('is-down');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div ref={ring} className={`cursor ${label ? 'has-label' : ''}`} aria-hidden="true">
      <span className="cursor__ring" />
      <span className="cursor__label">{label}</span>
    </div>
  );
}
