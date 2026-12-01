import { useShop } from '../context/ShopContext';
import { brand } from '../data/brand';
import { useNavigate } from '../hooks/useNavigate';
import { IconBag, IconChat, IconGrid, IconHome, IconSearch } from './Icons';

/**
 * Navigation du pouce (mobile) : accueil, boutique, recherche, WhatsApp, panier.
 * Plus besoin de remonter en haut de page pour acheter.
 */
export function BottomNav({ onContact }: { onContact: () => void }) {
  const { count, openPanel, panel } = useShop();
  const navigate = useNavigate();

  const whatsapp = () => {
    if (brand.whatsapp) {
      const text = encodeURIComponent(`Bonjour ${brand.shortName}, j’ai une question.`);
      window.open(`https://wa.me/${brand.whatsapp}?text=${text}`, '_blank', 'noopener');
    } else onContact();
  };

  return (
    <nav className="bottom-nav" aria-label="Navigation rapide">
      <button onClick={() => navigate('top')}>
        <IconHome />
        <span>Accueil</span>
      </button>
      <button onClick={() => navigate('boutique')}>
        <IconGrid />
        <span>Boutique</span>
      </button>
      <button onClick={() => openPanel('search')} className={panel === 'search' ? 'is-active' : ''}>
        <IconSearch />
        <span>Recherche</span>
      </button>
      <button onClick={whatsapp} className="bottom-nav__wa">
        <IconChat />
        <span>WhatsApp</span>
      </button>
      <button onClick={() => openPanel('cart')} className={panel === 'cart' ? 'is-active' : ''} data-cart-target-mobile aria-label={`Panier, ${count} article${count > 1 ? 's' : ''}`}>
        <span className="bottom-nav__bag">
          <IconBag />
          {count > 0 && <em>{count}</em>}
        </span>
        <span>Panier</span>
      </button>
    </nav>
  );
}

/** Bouton WhatsApp flottant (ordinateur). */
export function WhatsAppFab({ onContact }: { onContact: () => void }) {
  const open = () => {
    if (brand.whatsapp) {
      const text = encodeURIComponent(`Bonjour ${brand.shortName}, j’ai une question.`);
      window.open(`https://wa.me/${brand.whatsapp}?text=${text}`, '_blank', 'noopener');
    } else onContact();
  };
  return (
    <button className="wa-fab" onClick={open} aria-label="Nous écrire sur WhatsApp">
      <IconChat width={22} height={22} />
      <span>Une question ? Écrivez-nous</span>
    </button>
  );
}
