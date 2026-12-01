import { useShop, scrollToId } from '../context/ShopContext';
import { scrollToTarget } from '../motion/smooth';
import type { CategoryId } from '../data/products';

export type NavTarget = 'collections' | 'nouveautes' | 'boutique' | 'best-sellers' | 'montres' | 'maison' | 'newsletter' | 'top';

/** Navigation interne : ferme les panneaux, applique le filtre éventuel puis fait défiler. */
export function useNavigate() {
  const { openPanel, openProduct, setFilter } = useShop();
  return (target: NavTarget, category?: CategoryId) => {
    openPanel(null);
    openProduct(null);
    let id: string = target;
    if (target === 'nouveautes') {
      setFilter('new');
      id = 'boutique';
    } else if (category) {
      setFilter(category);
      id = 'boutique';
    } else if (target === 'boutique') {
      setFilter('all');
    }
    // Laisse le temps au verrou de défilement de se lever.
    window.setTimeout(() => {
      if (id === 'top') scrollToTarget('top');
      else scrollToId(id);
    }, 40);
  };
}
