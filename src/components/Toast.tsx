import { useShop } from '../context/ShopContext';

export function Toast() {
  const { toast, openPanel, panel } = useShop();
  const visible = !!toast && panel !== 'cart';
  return (
    <div className={`toast ${visible ? 'is-visible' : ''}`} role="status" aria-live="polite">
      {visible && (
        <>
          <span>{toast}</span>
          <button onClick={() => openPanel('cart')}>Voir le panier</button>
        </>
      )}
    </div>
  );
}
