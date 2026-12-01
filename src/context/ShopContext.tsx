import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { products, type CategoryId, type Product } from '../data/products';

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
  add: (productId: string, options?: Record<string, string>, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  panel: Panel;
  openPanel: (p: Panel) => void;
  activeProduct: Product | null;
  openProduct: (id: string | null) => void;
  filter: CategoryId | 'all' | 'new';
  setFilter: (f: CategoryId | 'all' | 'new') => void;
  toast: string | null;
}

const ShopContext = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(reducer, undefined, loadCart);
  const [panel, setPanel] = useState<Panel>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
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

  const add = useCallback((productId: string, options: Record<string, string> = {}, qty = 1) => {
    dispatch({ type: 'add', productId, options, qty });
    const p = products.find((x) => x.id === productId);
    setToast(p ? `${p.name} ajouté au panier` : 'Ajouté au panier');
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
      openProduct: setActiveId,
      filter,
      setFilter,
      toast,
    };
  }, [cart, add, panel, activeId, filter, toast]);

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
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
};
