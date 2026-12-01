import type { CSSProperties } from 'react';
import { useShop } from '../context/ShopContext';
import { useNavigate } from '../hooks/useNavigate';
import { categories, products } from '../data/products';
import { brand } from '../data/brand';
import { NAV } from './Header';
import { IconArrow, IconChat, IconClose } from './Icons';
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

        <p className="eyebrow menu__eyebrow">Nos univers</p>
        <ul className="menu__cats">
          {categories.map((c, i) => (
            <li key={c.id} style={{ '--i': i } as CSSProperties}>
              <button onClick={() => (c.id === 'montres' ? navigate('montres') : navigate('boutique', c.id))}>
                <span className="menu__thumb">
                  <img src={c.id === 'montres' ? '/images/montres/signature-detail.svg' : c.image} alt="" loading="lazy" />
                </span>
                <span className="menu__cat-name">
                  {c.name}
                  {c.id === 'montres' && <em className="menu__badge">Nouveau</em>}
                </span>
                <span className="menu__count">{products.filter((p) => p.category === c.id).length}</span>
              </button>
            </li>
          ))}
        </ul>

        <nav className="menu__nav">
          {[...NAV.filter((n) => n.target !== 'montres'), { label: 'Meilleures ventes', target: 'best-sellers' as const }].map((item, i) => (
            <button key={item.target} className="menu__link" style={{ '--i': i + categories.length } as CSSProperties} onClick={() => navigate(item.target)}>
              <span>{item.label}</span>
              <IconArrow />
            </button>
          ))}
        </nav>

        <div className="menu__foot">
          <p>
            <IconChat width={16} height={16} /> Commande & conseil sur WhatsApp
          </p>
          <p className="menu__muted">{brand.hours}</p>
        </div>
      </aside>
    </div>
  );
}
