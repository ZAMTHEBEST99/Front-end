// src/context/useCart.js
import { useContext } from "react";
import { CartContext } from "./CartContextBase";

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans un CartProvider");
  return ctx;
}
