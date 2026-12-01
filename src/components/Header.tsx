import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useShop } from '../context/ShopContext';
import { useNavigate, type NavTarget } from '../hooks/useNavigate';
import { brand, formatPrice } from '../data/brand';
import { categories, products } from '../data/products';
import { IconArrow, IconBag, IconChevron, IconMenu, IconSearch } from './Icons';
import { Logo } from './Logo';

export const NAV: { label: string; target: NavTarget; badge?: string }[] = [
  { label: 'Montres', target: 'montres', badge: 'Nouveau' },
  { label: 'Nouveautés', target: 'nouveautes' },
  { label: 'La Maison', target: 'maison' },
];

const MESSAGES = [
  `Livraison offerte dès ${formatPrice(brand.freeShippingFrom)}`,
  'Paiement Wave, Orange Money ou à la livraison',
  'Nouveau : les montres pour femmes',
];

const JEWELRY = categories.filter((c) => c.id !== 'montres');

export function Header() {
  const { count, openPanel } = useShop();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [bump, setBump] = useState(false);
  const [mega, setMega] = useState(false);
  const [msg, setMsg] = useState(0);
  const closeTimer = useRef(0);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      const hide = y > 520 && y > last + 2;
      if (hide) setHidden(true);
      if (y < last - 2 || y < 520) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Expose l'état du header (la barre de filtres de la boutique s'y cale).
  useEffect(() => {
    document.documentElement.classList.toggle('header-hidden', hidden);
    if (hidden) setMega(false);
  }, [hidden]);

  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 450);
    return () => window.clearTimeout(t);
  }, [count]);

  // Messages défilants du bandeau.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 4200);
    return () => window.clearInterval(t);
  }, []);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 180);
  };
  const go = (target: NavTarget, cat?: (typeof categories)[number]['id']) => {
    setMega(false);
    navigate(target, cat);
  };

  return (
    <header className={`header ${scrolled || mega ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''} ${mega ? 'is-mega' : ''}`} onMouseLeave={closeMega}>
      <div className="announce" aria-live="polite">
        {MESSAGES.map((m, i) => (
          <p key={m} className={i === msg ? 'is-active' : ''} aria-hidden={i !== msg}>
            {m}
          </p>
        ))}
      </div>
      <div className="header__bar container">
        <button className="icon-btn header__menu" onClick={() => openPanel('menu')} aria-label="Ouvrir le menu">
          <IconMenu />
        </button>
        <nav className="header__nav" aria-label="Navigation principale">
          <button
            className={`nav-link nav-link--drop ${mega ? 'is-open' : ''}`}
            onMouseEnter={openMega}
            onFocus={openMega}
            onClick={() => (mega ? setMega(false) : openMega())}
            aria-expanded={mega}
            aria-controls="mega-menu"
          >
            Bijoux <IconChevron className="nav-link__chev" />
          </button>
          {NAV.map((item) => (
            <button key={item.target} className="nav-link" onMouseEnter={closeMega} onClick={() => go(item.target)}>
              {item.label}
              {item.badge && <span className="nav-link__dot" aria-label={item.badge} />}
            </button>
          ))}
        </nav>
        <a
          className="header__logo"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go('top');
          }}
        >
          <Logo />
        </a>
        <div className="header__actions">
          <button className="icon-btn header__search" onClick={() => openPanel('search')} aria-label="Rechercher un bijou">
            <IconSearch />
            <span className="header__action-label">Recherche</span>
          </button>
          <button className="icon-btn cart-btn" data-cart-target onClick={() => openPanel('cart')} aria-label={`Panier, ${count} article${count > 1 ? 's' : ''}`}>
            <IconBag />
            <span className="header__action-label">Panier</span>
            <span className={`cart-btn__count ${count ? 'has-items' : ''} ${bump ? 'is-bump' : ''}`}>{count}</span>
          </button>
        </div>
      </div>

      <div id="mega-menu" className="mega" onMouseEnter={openMega} aria-hidden={!mega}>
        <div className="container mega__inner">
          <div className="mega__cats">
            <p className="eyebrow">Les bijoux</p>
            <ul>
              {JEWELRY.map((c, i) => (
                <li key={c.id} style={{ '--i': i } as CSSProperties}>
                  <button onClick={() => go('boutique', c.id)} tabIndex={mega ? 0 : -1}>
                    <span className="mega__thumb">
                      <img src={c.image} alt="" loading="lazy" />
                    </span>
                    <span className="mega__name">{c.name}</span>
                    <span className="mega__count">{products.filter((p) => p.category === c.id).length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <button className="mega__feature" onClick={() => go('montres')} tabIndex={mega ? 0 : -1}>
            <img src="/images/montres/signature-detail.svg" alt="" loading="lazy" />
            <span className="mega__feature-text">
              <span className="eyebrow eyebrow--gold">Nouveau</span>
              <span className="mega__feature-title">Les montres</span>
              <span className="link-underline">
                Découvrir <IconArrow />
              </span>
            </span>
          </button>
          <button className="mega__feature mega__feature--alt" onClick={() => go('nouveautes')} tabIndex={mega ? 0 : -1}>
            <img src="/images/p-croissant.jpg" alt="" loading="lazy" />
            <span className="mega__feature-text">
              <span className="eyebrow eyebrow--gold">Cette semaine</span>
              <span className="mega__feature-title">Nouveautés</span>
              <span className="link-underline">
                Voir tout <IconArrow />
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
