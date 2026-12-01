import { useMemo, useState } from 'react';
import { defaultOptions, useShop } from '../context/ShopContext';
import { brand, formatPrice } from '../data/brand';
import { productImage, products } from '../data/products';
import { useNavigate } from '../hooks/useNavigate';
import { IconChat, IconClose, IconMinus, IconPlus } from './Icons';
import { inertProps } from './inert';

export function CartDrawer() {
  const { panel, openPanel, lines, count, subtotal, setQty, remove, clear, openProduct, add } = useShop();
  const navigate = useNavigate();
  const open = panel === 'cart';
  const [zone, setZone] = useState(0);
  const [payment, setPayment] = useState<string>(brand.payments[0]);
  const [step, setStep] = useState<'cart' | 'done'>('cart');
  const [message, setMessage] = useState('');

  const free = subtotal >= brand.freeShippingFrom;
  const shipping = lines.length === 0 || free ? 0 : brand.delivery[zone].price;
  const total = subtotal + shipping;
  const remaining = Math.max(brand.freeShippingFrom - subtotal, 0);
  const progress = Math.min(subtotal / brand.freeShippingFrom, 1);

  const suggestions = useMemo(() => products.filter((p) => p.bestSeller && !lines.some((l) => l.productId === p.id)).slice(0, 3), [lines]);

  const close = () => {
    openPanel(null);
    if (step === 'done') window.setTimeout(() => setStep('cart'), 400);
  };

  const order = () => {
    const rows = lines.map((l) => {
      const opts = Object.entries(l.options).map(([k, v]) => `${k} ${v.toLowerCase()}`).join(', ');
      return `• ${l.qty} × ${l.product.name}${opts ? ` (${opts})` : ''} — ${formatPrice(l.product.price * l.qty)}`;
    });
    const text = [
      `Bonjour ${brand.shortName}, je souhaite commander :`,
      ...rows,
      '',
      `Sous-total : ${formatPrice(subtotal)}`,
      `Livraison (${brand.delivery[zone].zone}) : ${shipping ? formatPrice(shipping) : 'offerte'}`,
      `Total : ${formatPrice(total)}`,
      `Paiement : ${payment}`,
    ].join('\n');
    setMessage(text);
    if (brand.whatsapp) {
      window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    setStep('done');
  };

  return (
    <div className={`layer drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="layer__scrim" onClick={close} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Panier" {...inertProps(open)}>
        <div className="drawer__head">
          <h2>
            {step === 'done' ? 'Commande prête' : 'Votre panier'} {step === 'cart' && <sup>{count}</sup>}
          </h2>
          <button className="icon-btn" onClick={close} aria-label="Fermer le panier">
            <IconClose />
          </button>
        </div>

        {step === 'done' ? (
          <div className="drawer__body drawer__done" data-lenis-prevent>
            <p className="eyebrow">Merci pour votre confiance</p>
            <p className="drawer__done-lead">
              Votre commande est envoyée à {brand.shortName} sur WhatsApp. La boutique confirme la disponibilité et vous
              transmet le lien de paiement {payment}.
            </p>
            <pre className="drawer__message">{message}</pre>
            <p className="drawer__note">
              Démo : en production, ce message s’ouvre directement dans WhatsApp, déjà rempli. Aucun paiement n’est
              effectué sur le site.
            </p>
            <button
              className="btn btn--dark btn--block"
              onClick={() => {
                clear();
                setStep('cart');
                navigate('boutique');
              }}
            >
              Continuer mes achats
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="drawer__body drawer__empty" data-lenis-prevent>
            <p className="drawer__empty-title">Votre panier est vide.</p>
            <p>Laissez-vous tenter par nos pièces les plus aimées.</p>
            <ul className="mini-list">
              {suggestions.map((p) => (
                <li key={p.id}>
                  <button className="mini-list__open" onClick={() => openProduct(p.id)}>
                    <img src={p.images[0]} alt="" />
                    <span>
                      <strong>{p.name}</strong>
                      {formatPrice(p.price)}
                    </span>
                  </button>
                  {!p.variants?.some((v) => v.name === 'Taille') && (
                    <button className="icon-btn icon-btn--ring" onClick={(e) => add(p.id, defaultOptions(p), 1, e.currentTarget.parentElement?.querySelector('img'))} aria-label={`Ajouter ${p.name}`}>
                      <IconPlus />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <button className="btn btn--dark btn--block" onClick={() => navigate('boutique')}>
              Voir la boutique
            </button>
          </div>
        ) : (
          <>
            <div className="drawer__body" data-lenis-prevent>
              <div className="ship-meter">
                <p>
                  {free ? (
                    <>La livraison vous est <strong>offerte</strong>.</>
                  ) : (
                    <>Plus que <strong>{formatPrice(remaining)}</strong> pour la livraison offerte.</>
                  )}
                </p>
                <div className="ship-meter__bar">
                  <span style={{ transform: `scaleX(${progress})` }} />
                </div>
              </div>

              <ul className="cart-lines">
                {lines.map((l) => (
                  <li key={l.key} className="cart-line">
                    <button className="cart-line__img" onClick={() => openProduct(l.productId)} aria-label={`Voir ${l.product.name}`}>
                      <img src={productImage(l.product, l.options)} alt="" />
                    </button>
                    <div className="cart-line__info">
                      <div className="cart-line__top">
                        <h3>{l.product.name}</h3>
                        <p className="cart-line__price">{formatPrice(l.product.price * l.qty)}</p>
                      </div>
                      {Object.keys(l.options).length > 0 && (
                        <p className="cart-line__opts">
                          {Object.entries(l.options)
                            .map(([k, v]) => `${k} : ${v}`)
                            .join(' · ')}
                        </p>
                      )}
                      <div className="cart-line__bottom">
                        <div className="qty" role="group" aria-label="Quantité">
                          <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="Diminuer la quantité">
                            <IconMinus width={14} height={14} />
                          </button>
                          <span aria-live="polite">{l.qty}</span>
                          <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="Augmenter la quantité">
                            <IconPlus width={14} height={14} />
                          </button>
                        </div>
                        <button className="link-muted" onClick={() => remove(l.key)}>
                          Retirer
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <fieldset className="field-group">
                <legend>Livraison</legend>
                <label className="select select--full">
                  <span className="visually-hidden">Zone de livraison</span>
                  <select value={zone} onChange={(e) => setZone(Number(e.target.value))}>
                    {brand.delivery.map((d, i) => (
                      <option key={d.zone} value={i}>
                        {d.zone} · {d.delay} · {free ? 'offerte' : formatPrice(d.price)}
                      </option>
                    ))}
                  </select>
                </label>
              </fieldset>

              <fieldset className="field-group">
                <legend>Paiement</legend>
                <div className="pay-options">
                  {brand.payments.map((p) => (
                    <label key={p} className={`pay-option ${payment === p ? 'is-active' : ''}`}>
                      <input type="radio" name="payment" value={p} checked={payment === p} onChange={() => setPayment(p)} />
                      {p}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="drawer__foot">
              <dl className="totals">
                <div>
                  <dt>Sous-total</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>Livraison</dt>
                  <dd>{shipping ? formatPrice(shipping) : 'Offerte'}</dd>
                </div>
                <div className="totals__grand">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <button className="btn btn--dark btn--block" onClick={order}>
                <IconChat />
                Commander sur WhatsApp
              </button>
              <p className="drawer__note">Paiement Wave, Orange Money ou à la livraison. Aucun paiement en ligne sur la démo.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
