import type { CSSProperties } from 'react';
import { useShop } from '../context/ShopContext';
import { useNavigate } from '../hooks/useNavigate';
import { categories } from '../data/products';
import { brand } from '../data/brand';
import { NAV } from './Header';
import { IconArrow, IconClose } from './Icons';
import { Logo } from './Logo';
import { inertProps } from './inert';

export function MobileMenu() {
  const { panel, openPanel } = useShop();
  const navigate = useNavigate();
  const open = panel === 'menu';

  return (
    <div className={`layer menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="layer__scrim" onClick={() => openPanel(null)} />
      <aside className="menu__panel" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu" {...inertProps(open)}>
        <div className="menu__head">
          <Logo compact />
          <button className="icon-btn" onClick={() => openPanel(null)} aria-label="Fermer le menu">
            <IconClose />
          </button>
        </div>
        <nav className="menu__nav">
          {NAV.map((item, i) => (
            <button key={item.target} className="menu__link" style={{ '--i': i } as CSSProperties} onClick={() => navigate(item.target)}>
              <span>{item.label}</span>
              <IconArrow />
            </button>
          ))}
        </nav>
        <div className="menu__cats">
          <p className="eyebrow">Par catégorie</p>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                <button onClick={() => navigate('boutique', c.id)}>
                  <img src={c.image} alt="" loading="lazy" />
                  <span>{c.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="menu__foot">
          <p>Commande & conseil sur WhatsApp</p>
          <p className="menu__muted">{brand.hours}</p>
        </div>
      </aside>
    </div>
  );
}
