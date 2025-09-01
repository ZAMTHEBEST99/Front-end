// src/components/CartButton.jsx
import { useCart } from "../context/useCart";

export default function CartButton() {
  const { items, setOpen } = useCart();
  const count = items.reduce((s, p) => s + p.qty, 0);

  return (
    <button className="btn-ghost text-sm" onClick={() => setOpen(true)}>
      Panier {count > 0 ? `(${count})` : ""}
    </button>
  );
}
