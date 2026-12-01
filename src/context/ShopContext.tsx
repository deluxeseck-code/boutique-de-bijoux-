import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { productImage, products, type CategoryId, type Product } from '../data/products';
import { lockScroll, scrollToTarget } from '../motion/smooth';

export interface CartLine {
  key: string;
  productId: string;
  options: Record<string, string>;
  qty: number;
}

type Action =
  | { type: 'add'; productId: string; options: Record<string, string>; qty: number }
  | { type: 'setQty'; key: string; qty: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' };

const lineKey = (productId: string, options: Record<string, string>) =>
  [productId, ...Object.entries(options).map(([k, v]) => `${k}:${v}`)].join('|');

function reducer(state: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.productId, action.options);
      const existing = state.find((l) => l.key === key);
      if (existing) return state.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + action.qty, 20) } : l));
      return [...state, { key, productId: action.productId, options: action.options, qty: action.qty }];
    }
    case 'setQty':
      if (action.qty <= 0) return state.filter((l) => l.key !== action.key);
      return state.map((l) => (l.key === action.key ? { ...l, qty: Math.min(action.qty, 20) } : l));
    case 'remove':
      return state.filter((l) => l.key !== action.key);
    case 'clear':
      return [];
  }
}

const STORAGE_KEY = 'bally-glamour-cart';

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    return Array.isArray(parsed) ? parsed.filter((l) => products.some((p) => p.id === l.productId)) : [];
  } catch {
    return [];
  }
}

export type Panel = null | 'cart' | 'search' | 'menu';

interface ShopState {
  lines: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  /** `source` : élément (image) d'où part l'animation « vol vers le panier ». */
  add: (productId: string, options?: Record<string, string>, qty?: number, source?: Element | null) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  panel: Panel;
  openPanel: (p: Panel) => void;
  activeProduct: Product | null;
  /** Ouvre une fiche ; `origin` = point du clic (révélation circulaire), `options` = options pré-choisies. */
  openProduct: (id: string | null, origin?: { x: number; y: number }, options?: Record<string, string>) => void;
  productOrigin: { x: number; y: number } | null;
  productOptions: Record<string, string> | null;
  filter: CategoryId | 'all' | 'new';
  setFilter: (f: CategoryId | 'all' | 'new') => void;
  toast: string | null;
}

const ShopContext = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(reducer, undefined, loadCart);
  const [panel, setPanel] = useState<Panel>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [productOrigin, setProductOrigin] = useState<{ x: number; y: number } | null>(null);
  const [productOptions, setProductOptions] = useState<Record<string, string> | null>(null);
  const [filter, setFilter] = useState<ShopState['filter']>('all');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* stockage indisponible : le panier reste en mémoire */
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Bloque le défilement de la page quand un panneau ou une fiche est ouvert.
  const locked = panel !== null || activeId !== null;
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', locked);
    lockScroll(locked);
  }, [locked]);

  // Touche Échap : ferme la couche la plus haute.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeId) setActiveId(null);
      else setPanel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId]);

  const add = useCallback((productId: string, options: Record<string, string> = {}, qty = 1, source?: Element | null) => {
    dispatch({ type: 'add', productId, options, qty });
    const p = products.find((x) => x.id === productId);
    setToast(p ? `${p.name} ajouté au panier` : 'Ajouté au panier');
    if (p && source) {
      const rect = source.getBoundingClientRect();
      window.dispatchEvent(new CustomEvent('bally:fly', { detail: { src: productImage(p, options), rect } }));
    }
  }, []);

  const openProduct = useCallback((id: string | null, origin?: { x: number; y: number }, options?: Record<string, string>) => {
    if (id) {
      setProductOrigin(origin ?? null);
      setProductOptions(options ?? null);
    }
    setActiveId(id);
  }, []);

  const value = useMemo<ShopState>(() => {
    const lines = cart
      .map((l) => ({ ...l, product: products.find((p) => p.id === l.productId)! }))
      .filter((l) => l.product);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add,
      setQty: (key, qty) => dispatch({ type: 'setQty', key, qty }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
      panel,
      openPanel: setPanel,
      activeProduct: products.find((p) => p.id === activeId) ?? null,
      openProduct,
      productOrigin,
      productOptions,
      filter,
      setFilter,
      toast,
    };
  }, [cart, add, openProduct, productOrigin, productOptions, panel, activeId, filter, toast]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop doit être utilisé dans <ShopProvider>');
  return ctx;
}

export const defaultOptions = (p: Product) =>
  Object.fromEntries((p.variants ?? []).map((v) => [v.name, v.options[0]])) as Record<string, string>;

export const scrollToId = (id: string) => {
  const header = window.innerWidth >= 1024 ? 76 : 64;
  scrollToTarget(`#${id}`, -header + 1);
};

/** Point central d'un événement de clic, pour l'ouverture circulaire de la fiche produit. */
export const clickOrigin = (e: { clientX: number; clientY: number; currentTarget: EventTarget }) => {
  if (e.clientX || e.clientY) return { x: e.clientX, y: e.clientY };
  const r = (e.currentTarget as Element).getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
