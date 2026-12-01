import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { clickOrigin, useShop } from '../context/ShopContext';
import { formatPrice } from '../data/brand';
import { products } from '../data/products';
import { SIGNATURE_DIALS, SIGNATURE_STRAPS, watchModels } from '../data/watches';
import { DakarTime } from './DakarTime';
import { IconArrow } from './Icons';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';
import { DIALS, STRAPS, WatchArt, type DialId, type StrapId } from './watch/WatchArt';

/**
 * « L'heure dorée » : la montre Signature en direct (heure réelle de Dakar),
 * à composer (cadran et bracelet), puis toute la collection de montres.
 */
export function Watches() {
  const { add, openProduct } = useShop();
  const [dial, setDial] = useState<DialId>('champagne');
  const [strap, setStrap] = useState<StrapId>('milanaise');
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const signature = products.find((p) => p.id === 'montre-signature')!;
  const watches = products.filter((p) => p.category === 'montres');
  const options = { Cadran: DIALS[dial].label, Bracelet: STRAPS[strap].label };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !tilt.current || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.current.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
    stage.current.style.setProperty('--gx', `${50 + x * 40}%`);
    stage.current.style.setProperty('--gy', `${50 + y * 40}%`);
  };
  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = '';
  };

  return (
    <section id="montres" className="watches" aria-label="Montres pour femmes">
      <div className="container watches__head">
        <Reveal>
          <p className="eyebrow eyebrow--gold">Nouveau · Montres pour femmes</p>
          <h2 className="display">
            L’heure <em className="gold-text">dorée</em>
          </h2>
        </Reveal>
        <Reveal delay={120} className="watches__intro">
          <p>
            Des montres fines, pensées comme des bijoux : boîtiers dorés, cadrans soleillés ou nacrés, bracelets
            milanais, cuir ou maillons.
          </p>
        </Reveal>
      </div>

      <div className="container watches__stage-wrap">
        <div className="watches__stage" ref={stage} onPointerMove={onMove} onPointerLeave={onLeave}>
          <svg className="watches__ring" viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <path id="watch-ring-path" d="M200 200 m-176 0 a176 176 0 1 1 352 0 a176 176 0 1 1 -352 0" />
            </defs>
            <text>
              <textPath href="#watch-ring-path" startOffset="0">
                BALLY GLAMOUR · L’HEURE DORÉE · DAKAR · BALLY GLAMOUR · L’HEURE DORÉE · DAKAR ·
              </textPath>
            </text>
          </svg>
          <div className="watches__glow" aria-hidden="true" />
          <div className="watches__tilt" ref={tilt}>
            <WatchArt
              spec={{ ...watchModels.signature, dial, strap }}
              time="live"
              framing="stage"
              className="watches__watch"
              title={`Montre Signature, cadran ${DIALS[dial].label.toLowerCase()}, ${STRAPS[strap].label.toLowerCase()}`}
            />
          </div>
          <p className="watches__time">
            Il est <DakarTime /> à Dakar
          </p>
        </div>

        <div className="watches__config">
          <p className="eyebrow">Composez votre montre</p>
          <h3 className="watches__name">Signature Almadies</h3>
          <p className="watches__price">{formatPrice(signature.price)}</p>

          <fieldset className="watches__field">
            <legend>
              Cadran <span>{DIALS[dial].label}</span>
            </legend>
            <div className="swatches">
              {SIGNATURE_DIALS.map((d) => (
                <label key={d} className={`swatch-dial ${d === dial ? 'is-active' : ''}`} title={DIALS[d].label}>
                  <input type="radio" name="sig-dial" value={d} checked={d === dial} onChange={() => setDial(d)} />
                  <span style={{ '--c': DIALS[d].swatch } as CSSProperties} />
                  <em className="visually-hidden">{DIALS[d].label}</em>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="watches__field">
            <legend>
              Bracelet <span>{STRAPS[strap].label}</span>
            </legend>
            <div className="swatches swatches--straps">
              {SIGNATURE_STRAPS.map((s) => (
                <label key={s} className={`swatch-strap ${s === strap ? 'is-active' : ''}`}>
                  <input type="radio" name="sig-strap" value={s} checked={s === strap} onChange={() => setStrap(s)} />
                  <i style={{ background: STRAPS[s].swatch }} />
                  {STRAPS[s].label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="watches__actions">
            <button
              className="btn btn--gold"
              onClick={(e) => add(signature.id, options, 1, stage.current?.querySelector('svg.watches__watch') ?? e.currentTarget)}
            >
              Ajouter au panier · {formatPrice(signature.price)}
            </button>
            <button className="link-underline link-underline--light" onClick={(e) => openProduct(signature.id, clickOrigin(e), options)}>
              Voir le détail <IconArrow />
            </button>
          </div>
          <ul className="watches__perks">
            <li>Boîtier 36 mm doré à l’or fin</li>
            <li>Étanche 3 ATM · Garantie 1 an</li>
            <li>Livrée dans son écrin</li>
          </ul>
        </div>
      </div>

      <div className="container watches__list">
        <div className="watches__list-head">
          <h3>La collection</h3>
          <span>{watches.length} modèles</span>
        </div>
        <div className="watches__grid">
          {watches.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90} className="watches__item">
              <ProductCard product={p} tone="dark" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
