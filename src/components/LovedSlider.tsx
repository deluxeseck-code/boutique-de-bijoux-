import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { bestSellers } from '../data/products';
import { useNavigate } from '../hooks/useNavigate';
import { IconArrow, IconChevron } from './Icons';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

/** « Les plus aimés » : carrousel horizontal (glisser au doigt, à la souris, ou flèches). */
export function LovedSlider() {
  const navigate = useNavigate();
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.loved__item');
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 24) * 2, behavior: 'smooth' });
  };

  // Glisser à la souris (le tactile utilise le défilement natif).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.classList.add('is-dragging');
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    track.current?.classList.remove('is-dragging');
    window.setTimeout(() => (drag.current = null), 0);
  };

  return (
    <section id="best-sellers" className="section loved" aria-label="Les plus aimés">
      <div className="container">
        <div className="section-head section-head--row">
          <Reveal>
            <p className="eyebrow">Meilleures ventes</p>
            <h2 className="display">
              Les plus <em className="gold-text gold-text--dark">aimés</em>
            </h2>
          </Reveal>
          <div className="loved__nav">
            <button className="round-btn" onClick={() => scrollBy(-1)} disabled={edges.start} aria-label="Précédents">
              <IconChevron className="flip" />
            </button>
            <button className="round-btn" onClick={() => scrollBy(1)} disabled={edges.end} aria-label="Suivants">
              <IconChevron />
            </button>
            <button className="link-underline loved__all" onClick={() => navigate('boutique')}>
              Tout voir <IconArrow />
            </button>
          </div>
        </div>
      </div>

      <div
        className="loved__track"
        ref={track}
        data-cursor="Glisser"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.stopPropagation();
            e.preventDefault();
          }
        }}
      >
        {bestSellers.map((p, i) => (
          <div key={p.id} className="loved__item" style={{ '--i': i } as CSSProperties}>
            <span className="loved__rank">N° {i + 1}</span>
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <div className="container">
        <div className="loved__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
        </div>
      </div>
    </section>
  );
}
