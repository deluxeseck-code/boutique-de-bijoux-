import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useShop } from '../context/ShopContext';
import { useNavigate } from '../hooks/useNavigate';
import { watchModels } from '../data/watches';
import { gsap, prefersReducedMotion } from '../motion/smooth';
import { DakarTime } from './DakarTime';
import { INTRO_DONE, isIntroDone } from './Preloader';
import { IconArrow, IconChevron } from './Icons';
import { WatchArt } from './watch/WatchArt';

const DURATION = 7000;

type Media =
  | { type: 'image'; src: string; sm: string; pos: string; posMobile: string; alt: string }
  | { type: 'watch' };

interface Slide {
  key: string;
  label: string;
  kicker: string;
  l1: string;
  l2: string;
  lead: ReactNode;
  cta: string;
  media: Media;
}

const SLIDES: Slide[] = [
  {
    key: 'colliers',
    label: 'Colliers',
    kicker: 'Nouvelle collection · Lumière d’Or',
    l1: 'L’or,',
    l2: 'à fleur de peau.',
    lead: 'Des bijoux dorés choisis à Dakar pour sublimer votre quotidien, et chacune de vos cérémonies.',
    cta: 'Découvrir les colliers',
    media: {
      type: 'image',
      src: '/images/hero-chaine-or.jpg',
      sm: '/images/hero-chaine-or-sm.jpg',
      pos: '50% 26%',
      posMobile: '50% 22%',
      alt: 'Femme portant un collier maille dorée et un bracelet assorti sur une robe noire',
    },
  },
  {
    key: 'montres',
    label: 'Montres',
    kicker: 'Nouveau · Montres pour femmes',
    l1: 'L’heure',
    l2: 'dorée.',
    lead: (
      <>
        Six montres fines, pensées comme des bijoux. Il est <DakarTime /> à Dakar : l’heure de briller.
      </>
    ),
    cta: 'Découvrir les montres',
    media: { type: 'watch' },
  },
  {
    key: 'parures',
    label: 'Parures',
    kicker: 'Mariages · Baptêmes · Tabaski',
    l1: 'Pour vos',
    l2: 'grands jours.',
    lead: 'Parures, joncs et pièces de cérémonie, pour briller quand tous les regards sont sur vous.',
    cta: 'Voir les parures',
    media: {
      type: 'image',
      src: '/images/editorial-parure.jpg',
      sm: '/images/editorial-parure-sm.jpg',
      pos: '62% 50%',
      posMobile: '64% 50%',
      alt: 'Parure dorée de cérémonie sertie de pierres rouges',
    },
  },
];

export function Hero() {
  const navigate = useNavigate();
  const { panel, activeProduct } = useShop();
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);
  const [reduce] = useState(prefersReducedMotion);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const slide = SLIDES[index];
  const paused = !ready || hover || !inView || docHidden || panel !== null || activeProduct !== null || reduce;

  const goTo = useCallback(
    (i: number) => {
      const next = (i + SLIDES.length) % SLIDES.length;
      if (next === index) return;
      setPrev(index);
      setIndex(next);
    },
    [index],
  );

  // Démarrage après l'écran d'ouverture.
  useEffect(() => {
    const go = () => setReady(true);
    if (isIntroDone()) go();
    window.addEventListener(INTRO_DONE, go);
    const t = window.setTimeout(go, 2600);
    return () => {
      window.removeEventListener(INTRO_DONE, go);
      window.clearTimeout(t);
    };
  }, []);

  // Pause quand le hero n'est pas visible ou que l'onglet est en arrière-plan.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting && e.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.6] });
    io.observe(el);
    const onVis = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // Profondeur au défilement.
  useEffect(() => {
    const el = root.current;
    if (!el || reduce) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
        .to('.hero__media-inner', { yPercent: 16, ease: 'none' }, 0)
        .to('.hero__content', { y: -110, opacity: 0, ease: 'none' }, 0)
        .to('.hero__bottom', { opacity: 0, ease: 'none' }, 0)
        .to('.hero__veil', { opacity: 0.65, ease: 'none' }, 0);
    }, el);
    return () => ctx.revert();
  }, [reduce]);

  const action = (key: string) => {
    if (key === 'montres') navigate('montres');
    else navigate('boutique', key as 'colliers' | 'parures');
  };

  return (
    <section
      id="top"
      ref={root}
      className={`hero ${ready ? 'is-ready' : ''} ${paused ? 'is-paused' : ''} hero--${slide.key}`}
      aria-roledescription="carrousel"
      aria-label="À la une"
      onMouseEnter={() => window.matchMedia('(pointer: fine)').matches && setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) goTo(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hero__media">
        <div className="hero__media-inner">
          {SLIDES.map((s, i) => (
            <div
              key={s.key}
              className={`hs-media hs-media--${s.media.type} ${i === index ? 'is-active' : ''} ${i === prev ? 'is-prev' : ''}`}
              aria-hidden={i !== index}
            >
              {s.media.type === 'image' ? (
                <picture>
                  <source media="(max-width: 700px)" srcSet={s.media.sm} />
                  <img
                    src={s.media.src}
                    alt={s.media.alt}
                    style={{ '--pos': s.media.pos, '--pos-m': s.media.posMobile } as CSSProperties}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                </picture>
              ) : (
                <div className="hs-stage">
                  <div className="hs-halo" />
                  <div className="hs-watch-float">
                    <WatchArt spec={watchModels.signature} time="live" framing="stage" className="hs-watch" title="Montre Signature à l’heure de Dakar" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="hero__veil" />
      </div>

      <div className="hero__content container">
        <div className="hero__text" key={slide.key}>
          <p className="eyebrow hero__kicker hs-line">
            <span style={{ '--d': '0ms' } as CSSProperties}>{slide.kicker}</span>
          </p>
          <h1 className="hero__title">
            <span className="hs-line">
              <span style={{ '--d': '110ms' } as CSSProperties}>{slide.l1}</span>
            </span>
            <span className="hs-line hero__title-gold">
              <span style={{ '--d': '230ms' } as CSSProperties}>
                <span className="gold-text">{slide.l2}</span>
              </span>
            </span>
          </h1>
          <p className="hero__lead hs-line">
            <span style={{ '--d': '380ms' } as CSSProperties}>{slide.lead}</span>
          </p>
          <div className="hero__ctas hs-fade" style={{ '--d': '520ms' } as CSSProperties}>
            <button className="btn btn--light" onClick={() => action(slide.key)}>
              {slide.cta}
              <IconArrow />
            </button>
            <button className="link-underline link-underline--light" onClick={() => navigate('boutique')}>
              Toute la boutique
            </button>
          </div>
        </div>
      </div>

      <div className="hero__bottom container">
        <ol className="hs-progress" style={{ '--dur': `${DURATION}ms` } as CSSProperties}>
          {SLIDES.map((s, i) => (
            <li key={s.key}>
              <button
                className={i === index ? 'is-active' : i < index ? 'is-done' : ''}
                onClick={() => goTo(i)}
                aria-label={`Afficher : ${s.label}`}
                aria-current={i === index}
              >
                <span className="hs-progress__label">{s.label}</span>
                <span className="hs-progress__bar">
                  <span className="hs-progress__fill" onAnimationEnd={i === index && !reduce ? () => goTo(index + 1) : undefined} />
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="hs-controls">
          <span className="hs-count" aria-hidden="true">
            0{index + 1} <i>/</i> 0{SLIDES.length}
          </span>
          <button className="hs-arrow hs-arrow--prev" onClick={() => goTo(index - 1)} aria-label="Slide précédente">
            <IconChevron />
          </button>
          <button className="hs-arrow" onClick={() => goTo(index + 1)} aria-label="Slide suivante">
            <IconChevron />
          </button>
        </div>
      </div>
    </section>
  );
}
