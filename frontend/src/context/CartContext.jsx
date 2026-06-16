import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useAuth } from './AuthContext';
import { fetchCart, addCartItem, patchCartItem, deleteCartItem, clearCartApi } from '../api';

const CartContext = createContext(null);

const computeSummary = (items) => {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const deliveryFee = subtotal >= 45 || subtotal === 0 ? 0 : 3.99;
  const serviceFee = +(subtotal * 0.05).toFixed(2);
  const tax = +(subtotal * 0.0875).toFixed(2);
  const total = +(subtotal + deliveryFee + serviceFee + tax).toFixed(2);
  return { subtotal: +subtotal.toFixed(2), count, deliveryFee, serviceFee, tax, total };
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('er_cart_local');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [serverSummary, setServerSummary] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const migratedFor = useRef(null);

  // Persist local items when not logged in
  useEffect(() => {
    if (!user) localStorage.setItem('er_cart_local', JSON.stringify(items));
  }, [items, user]);

  // Sync from server when user logs in; migrate local items first
  useEffect(() => {
    let active = true;
    if (!user) {
      setServerSummary(null);
      migratedFor.current = null;
      return undefined;
    }
    (async () => {
      try {
        // One-time migration of local items into server cart
        if (migratedFor.current !== user.id) {
          const local = JSON.parse(localStorage.getItem('er_cart_local') || '[]');
          for (const it of local) {
            try { await addCartItem(it.id, it.qty); } catch (_) { /* ignore */ }
          }
          if (local.length) localStorage.removeItem('er_cart_local');
          migratedFor.current = user.id;
        }
        const data = await fetchCart();
        if (!active) return;
        setItems(data.items.map((l) => ({
          id: l.productId, name: l.name, price: l.price, unit: l.unit, img: l.img,
          storeId: l.storeId, oldPrice: l.oldPrice, badge: l.badge, qty: l.qty,
        })));
        setServerSummary(data.summary);
      } catch (e) { /* ignore */ }
    })();
    return () => { active = false; };
  }, [user]);

  const refreshFromServer = useCallback(async () => {
    const data = await fetchCart();
    setItems(data.items.map((l) => ({
      id: l.productId, name: l.name, price: l.price, unit: l.unit, img: l.img,
      storeId: l.storeId, oldPrice: l.oldPrice, badge: l.badge, qty: l.qty,
    })));
    setServerSummary(data.summary);
  }, []);

  const addItem = useCallback(async (product, qty = 1) => {
    if (user) {
      const data = await addCartItem(product.id, qty);
      setItems(data.items.map((l) => ({
        id: l.productId, name: l.name, price: l.price, unit: l.unit, img: l.img,
        storeId: l.storeId, oldPrice: l.oldPrice, badge: l.badge, qty: l.qty,
      })));
      setServerSummary(data.summary);
      return;
    }
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { ...product, qty }];
    });
  }, [user]);

  const updateQty = useCallback(async (id, qty) => {
    if (user) {
      const data = await patchCartItem(id, Math.max(0, qty));
      setItems(data.items.map((l) => ({
        id: l.productId, name: l.name, price: l.price, unit: l.unit, img: l.img,
        storeId: l.storeId, oldPrice: l.oldPrice, badge: l.badge, qty: l.qty,
      })));
      setServerSummary(data.summary);
      return;
    }
    setItems((prev) => {
      if (qty <= 0) return prev.filter((i) => i.id !== id);
      return prev.map((i) => (i.id === id ? { ...i, qty } : i));
    });
  }, [user]);

  const removeItem = useCallback(async (id) => {
    if (user) {
      const data = await deleteCartItem(id);
      setItems(data.items.map((l) => ({
        id: l.productId, name: l.name, price: l.price, unit: l.unit, img: l.img,
        storeId: l.storeId, oldPrice: l.oldPrice, badge: l.badge, qty: l.qty,
      })));
      setServerSummary(data.summary);
      return;
    }
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, [user]);

  const clearCart = useCallback(async () => {
    if (user) {
      try { await clearCartApi(); } catch (_) { /* ignore */ }
    }
    setItems([]);
    setServerSummary(null);
  }, [user]);

  const localSummary = useMemo(() => computeSummary(items), [items]);
  const summary = user && serverSummary ? serverSummary : localSummary;

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, summary, isOpen, setIsOpen, refreshFromServer }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
