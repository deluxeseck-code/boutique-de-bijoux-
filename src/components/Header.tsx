import { useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext';
import { useNavigate, type NavTarget } from '../hooks/useNavigate';
import { brand, formatPrice } from '../data/brand';
import { IconBag, IconMenu, IconSearch } from './Icons';
import { Logo } from './Logo';

export const NAV: { label: string; target: NavTarget }[] = [
  { label: 'Collections', target: 'collections' },
  { label: 'Nouveautés', target: 'nouveautes' },
  { label: 'Meilleures ventes', target: 'best-sellers' },
  { label: 'La Maison', target: 'maison' },
];

export function Header() {
  const { count, openPanel } = useShop();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 520 && y > last + 2);
      if (y < last - 2) setHidden(false);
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

  // Petite pulsation du compteur quand le panier change.
  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 450);
    return () => window.clearTimeout(t);
  }, [count]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <div className="announce">
        <p>
          Livraison offerte dès {formatPrice(brand.freeShippingFrom)} <span aria-hidden="true">·</span>{' '}
          <span className="announce__extra">Paiement Wave & Orange Money</span>
        </p>
      </div>
      <div className="header__bar container">
        <button className="icon-btn header__menu" onClick={() => openPanel('menu')} aria-label="Ouvrir le menu">
          <IconMenu />
        </button>
        <nav className="header__nav" aria-label="Navigation principale">
          {NAV.map((item) => (
            <button key={item.target} className="nav-link" onClick={() => navigate(item.target)}>
              {item.label}
            </button>
          ))}
        </nav>
        <a
          className="header__logo"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            navigate('top');
          }}
        >
          <Logo />
        </a>
        <div className="header__actions">
          <button className="icon-btn" onClick={() => openPanel('search')} aria-label="Rechercher un bijou">
            <IconSearch />
            <span className="header__action-label">Recherche</span>
          </button>
          <button className="icon-btn cart-btn" onClick={() => openPanel('cart')} aria-label={`Panier, ${count} article${count > 1 ? 's' : ''}`}>
            <IconBag />
            <span className="header__action-label">Panier</span>
            <span className={`cart-btn__count ${count ? 'has-items' : ''} ${bump ? 'is-bump' : ''}`}>{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
