import { defaultOptions, useShop } from '../context/ShopContext';
import { formatPrice } from '../data/brand';
import type { Product } from '../data/products';
import { IconPlus } from './Icons';

export function variantHint(p: Product) {
  const v = p.variants?.[0];
  if (!v) return null;
  return v.name === 'Taille' ? `${v.options.length} tailles` : `${v.options.length} finitions`;
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { add, openProduct } = useShop();
  const needsChoice = product.variants?.some((v) => v.name === 'Taille');
  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  const quickAdd = () => {
    if (needsChoice) openProduct(product.id);
    else add(product.id, defaultOptions(product));
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <button className="product-card__open" data-cursor="Voir" onClick={() => openProduct(product.id)} aria-label={`Voir ${product.name}`}>
          <img
            className="product-card__img"
            src={product.images[0]}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
            style={product.focus ? { objectPosition: product.focus } : undefined}
          />
          {product.images[1] && <img className="product-card__img product-card__img--alt" src={product.images[1]} alt="" loading="lazy" />}
        </button>
        <div className="product-card__badges">
          {product.isNew && <span className="badge">Nouveau</span>}
          {discount > 0 && <span className="badge badge--dark">−{discount}%</span>}
        </div>
        <button className="product-card__add" onClick={quickAdd}>
          <IconPlus />
          <span>{needsChoice ? 'Choisir la taille' : 'Ajouter au panier'}</span>
        </button>
      </div>
      <button className="product-card__info" onClick={() => openProduct(product.id)}>
        <h3>{product.name}</h3>
        <p className="product-card__short">{product.short}</p>
        <p className="product-card__price">
          <span>{formatPrice(product.price)}</span>
          {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
          {variantHint(product) && <em>{variantHint(product)}</em>}
        </p>
      </button>
    </article>
  );
}
