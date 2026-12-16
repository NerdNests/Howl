"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, type Product } from "./products";
import { shippingFee, type ShippingId } from "./site";

export type CartLine = { slug: string; size: string; qty: number };
export type DetailedLine = CartLine & { product: Product };
export type User = { name: string; email: string; phone?: string };
export type Order = {
  id: string;
  date: string;
  total: number;
  payment: string;
  shipping?: ShippingId;
  address: string;
  lines: { slug: string; name: string; image: string; size: string; qty: number; price: number }[];
};
type State = { cart: CartLine[]; wishlist: string[]; user: User | null; orders: Order[] };

const empty: State = { cart: [], wishlist: [], user: null, orders: [] };
const KEY = "howl-store-v2";
const MAX_QTY = 10;

function useStoreValue() {
  const [state, setState] = useState<State>(empty);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (saved) setState({ ...empty, ...saved, cart: (saved.cart ?? []).filter((l: CartLine) => getProduct(l.slug)) });
    } catch {
      // Storage can be blocked; data then lasts for this visit only.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, ready]);

  const add = useCallback((slug: string, size: string, qty = 1) => {
    setState((s) => {
      const found = s.cart.find((l) => l.slug === slug && l.size === size);
      const cart = found
        ? s.cart.map((l) => (l === found ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
        : [...s.cart, { slug, size, qty }];
      return { ...s, cart };
    });
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setState((s) => ({
      ...s,
      cart: s.cart.flatMap((l) => {
        if (l.slug !== slug || l.size !== size) return [l];
        return qty <= 0 ? [] : [{ ...l, qty: Math.min(MAX_QTY, qty) }];
      }),
    }));
  }, []);

  const toggleWish = useCallback((slug: string) => {
    setState((s) => ({ ...s, wishlist: s.wishlist.includes(slug) ? s.wishlist.filter((x) => x !== slug) : [...s.wishlist, slug] }));
  }, []);

  // Demo accounts keep only name and email in this browser. Passwords are never stored.
  const signIn = useCallback((user: User) => setState((s) => ({ ...s, user })), []);
  const signOut = useCallback(() => setState((s) => ({ ...s, user: null })), []);

  const placeOrder = useCallback((details: { payment: string; address: string; shipping: ShippingId }) => {
    const id = `HW-${Date.now().toString(36).toUpperCase()}`;
    setState((s) => {
      const lines = s.cart.flatMap((l) => {
        const p = getProduct(l.slug);
        return p ? [{ ...l, name: p.name, image: p.image, price: p.price }] : [];
      });
      const sub = lines.reduce((n, l) => n + l.price * l.qty, 0);
      const total = sub + shippingFee(details.shipping, sub);
      const order: Order = { id, date: new Date().toISOString(), total, lines, ...details };
      return { ...s, cart: [], orders: [order, ...s.orders] };
    });
    return id;
  }, []);

  return useMemo(() => {
    const lines: DetailedLine[] = state.cart.flatMap((l) => {
      const product = getProduct(l.slug);
      return product ? [{ ...l, product }] : [];
    });
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);
    const shipping = shippingFee("standard", subtotal);
    return {
      ready, open, setOpen, lines, count, subtotal, shipping, total: subtotal + shipping,
      wishlist: state.wishlist, user: state.user, orders: state.orders,
      add, setQty, toggleWish, signIn, signOut, placeOrder,
    };
  }, [state, ready, open, add, setQty, toggleWish, signIn, signOut, placeOrder]);
}

const StoreContext = createContext<ReturnType<typeof useStoreValue> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  return <StoreContext.Provider value={useStoreValue()}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
