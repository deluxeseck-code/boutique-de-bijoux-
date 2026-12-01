import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { clickOrigin, defaultOptions, useShop } from '../context/ShopContext';
import { brand, formatPrice } from '../data/brand';
import { categoryName, products, type Product } from '../data/products';
import { IconChevron, IconClose, IconMinus, IconPlus } from './Icons';
import { inertProps } from './inert';
import { DIALS, STRAPS } from './watch/WatchArt';

const dialSwatch = (label: string) => Object.values(DIALS).find((d) => d.label === label)?.swatch;
const strapSwatch = (label: string) => Object.values(STRAPS).find((s) => s.label === label)?.swatch;

function Gallery({ product, images }: { product: Product; images: string[] }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const n = images.length;

  const go = (i: number) => {
    const next = (i + n) % n;
    setIndex(next);
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * next, behavior: 'smooth' });
  };

  // Synchronise l'index quand on glisse au doigt (scroll-snap).
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  return (
    <div className="gallery">
      <div className="gallery__track" ref={track} onScroll={onScroll}>
        {images.map((src, i) => (
          <div className="gallery__slide" key={i}>
            <img
              src={src}
              alt={`${product.name}, vue ${i + 1} sur ${n}`}
              style={i === 0 && product.focus ? { objectPosition: product.focus } : undefined}
            />
          </div>
        ))}
      </div>
      {n > 1 && (
        <>
          <button className="gallery__nav gallery__nav--prev" onClick={() => go(index - 1)} aria-label="Image précédente">
            <IconChevron />
          </button>
          <button className="gallery__nav gallery__nav--next" onClick={() => go(index + 1)} aria-label="Image suivante">
            <IconChevron />
          </button>
          <div className="gallery__thumbs">
            {images.map((src, i) => (
              <button
                key={i}
                className={i === index ? 'is-active' : ''}
                onClick={() => go(i)}
                aria-label={`Afficher l’image ${i + 1}`}
                aria-current={i === index}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="accordion" open={defaultOpen}>
      <summary>
        {title}
        <IconPlus width={16} height={16} />
      </summary>
      <div className="accordion__body">{children}</div>
    </details>
  );
}

export function ProductModal() {
  const { activeProduct: product, openProduct, add, openPanel, productOrigin, productOptions } = useShop();
  const [opts, setOpts] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const [last, setLast] = useState<Product | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const open = !!product;

  // Conserve le dernier produit affiché pendant l'animation de fermeture.
  useEffect(() => {
    if (product) {
      setLast(product);
      setOpts({ ...defaultOptions(product), ...(productOptions ?? {}) });
      setQty(1);
      scroller.current?.scrollTo({ top: 0 });
    }
  }, [product, productOptions]);

  // Point de départ de l'ouverture circulaire (relatif au panneau).
  useLayoutEffect(() => {
    const el = panel.current;
    if (!el || !product) return;
    const r = el.getBoundingClientRect();
    const o = productOrigin ?? { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    el.style.setProperty('--ox', `${o.x - r.left}px`);
    el.style.setProperty('--oy', `${o.y - r.top}px`);
  }, [product, productOrigin]);

  const p = product ?? last;
  if (!p) return <div className="layer pdp" aria-hidden="true"><div className="pdp__panel" ref={panel} /></div>;

  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const images = p.variantImage ? [p.variantImage(opts), ...p.images.slice(1)] : p.images;
  const flySource = () => scroller.current?.querySelector('.gallery__slide img') ?? null;

  return (
    <div className={`layer pdp ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="layer__scrim" onClick={() => openProduct(null)} />
      <div className="pdp__panel" ref={panel} role="dialog" aria-modal="true" aria-labelledby="pdp-title" {...inertProps(open)}>
        <button className="icon-btn pdp__close" onClick={() => openProduct(null)} aria-label="Fermer la fiche produit">
          <IconClose />
        </button>
        <div className="pdp__scroll" ref={scroller} data-lenis-prevent>
          <div className="pdp__grid">
            <Gallery key={p.id} product={p} images={images} />

            <div className="pdp__info">
              <p className="eyebrow">
                {categoryName(p.category)}
                {p.isNew && ' · Nouveauté'}
              </p>
              <h2 id="pdp-title">{p.name}</h2>
              <p className="pdp__price">
                {formatPrice(p.price)}
                {p.compareAt && <s>{formatPrice(p.compareAt)}</s>}
              </p>
              <p className="pdp__desc">{p.description}</p>

              {p.variants?.map((v) => (
                <fieldset key={v.name} className="variant">
                  <legend>
                    {v.name} <span>{opts[v.name]}</span>
                  </legend>
                  <div className="variant__options">
                    {v.options.map((o) => (
                      <label key={o} className={`variant__opt ${v.name !== 'Taille' ? 'variant__opt--swatch' : ''} ${opts[v.name] === o ? 'is-active' : ''}`}>
                        <input
                          type="radio"
                          name={`${p.id}-${v.name}`}
                          value={o}
                          checked={opts[v.name] === o}
                          onChange={() => setOpts((s) => ({ ...s, [v.name]: o }))}
                        />
                        {v.name === 'Finition' && <i className={`swatch swatch--${o === 'Doré' ? 'gold' : 'rose'}`} aria-hidden="true" />}
                        {v.name === 'Cadran' && <i className="swatch" style={{ background: dialSwatch(o) } as CSSProperties} aria-hidden="true" />}
                        {v.name === 'Bracelet' && <i className="swatch" style={{ background: strapSwatch(o) } as CSSProperties} aria-hidden="true" />}
                        {o}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}

              <div className="pdp__buy">
                <div className="qty qty--large" role="group" aria-label="Quantité">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuer la quantité">
                    <IconMinus width={14} height={14} />
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Augmenter la quantité">
                    <IconPlus width={14} height={14} />
                  </button>
                </div>
                <button className="btn btn--dark pdp__add" onClick={() => add(p.id, opts, qty, flySource())}>
                  Ajouter au panier · {formatPrice(p.price * qty)}
                </button>
              </div>
              <button
                className="link-underline pdp__now"
                onClick={() => {
                  add(p.id, opts, qty);
                  openProduct(null);
                  openPanel('cart');
                }}
              >
                Commander maintenant
              </button>

              <ul className="pdp__perks">
                <li>Livraison en 24 h à {brand.city}</li>
                <li>Paiement Wave, Orange Money ou à la livraison</li>
                <li>{p.category === 'montres' ? 'Écrin offert · Garantie 1 an' : 'Écrin cadeau offert'}</li>
              </ul>

              <div className="pdp__accordions">
                <Accordion title="Matière & détails" defaultOpen>
                  <ul>
                    {p.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </Accordion>
                <Accordion title="Livraison & échanges">
                  <p>
                    {brand.delivery.map((d) => `${d.zone} : ${d.delay}, ${formatPrice(d.price)}`).join(' · ')}. Livraison
                    offerte dès {formatPrice(brand.freeShippingFrom)}.
                  </p>
                  <p>Échange possible sous 7 jours (hors boucles d’oreilles).</p>
                </Accordion>
                <Accordion title="Entretien">
                  <p>
                    {p.category === 'montres'
                      ? 'Évitez les chocs et l’eau chaude, essuyez le boîtier avec un chiffon doux et faites changer la pile tous les deux ans.'
                      : 'Appliquez parfum et crème avant de porter vos bijoux, essuyez-les avec un chiffon doux et rangez-les dans leur écrin.'}
                  </p>
                </Accordion>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="pdp__related">
              <h3 className="eyebrow">Vous aimerez aussi</h3>
              <ul>
                {related.map((r) => (
                  <li key={r.id}>
                    <button onClick={(e) => openProduct(r.id, clickOrigin(e))}>
                      <span className="pdp__related-img">
                        <img src={r.images[0]} alt="" loading="lazy" style={r.focus ? { objectPosition: r.focus } : undefined} />
                      </span>
                      <span className="pdp__related-name">{r.name}</span>
                      <span className="pdp__related-price">{formatPrice(r.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
