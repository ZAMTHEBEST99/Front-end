// src/context/CartProvider.jsx
import { useEffect, useMemo, useState } from "react";
import { CartContext } from "./CartContextBase";

export default function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart_items")) || [];
    } catch {
      return [];
    }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(items));
  }, [items]);

  const addItem = (product, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.sku === product.sku);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + qty };
        return copy;
      }
      return [...prev, { ...product, qty }];
    });
    setOpen(true);
  };

  const removeItem = (sku) => setItems((prev) => prev.filter((p) => p.sku !== sku));
  const clear = () => setItems([]);
  const updateQty = (sku, qty) =>
    setItems((prev) =>
      prev.map((p) => (p.sku === sku ? { ...p, qty: Math.max(1, Number(qty)) } : p))
    );

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, p) => sum + (Number(p.priceXof) || 0) * p.qty, 0);
    return { subtotal };
  }, [items]);

  const value = { items, addItem, removeItem, clear, updateQty, open, setOpen, totals };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
