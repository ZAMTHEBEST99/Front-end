// src/components/CartSheet.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

export default function CartSheet() {
  const { open, setOpen, items, totals, removeItem, updateQty, clear } = useCart();

  if (!open) return null;

  return (
    <div className="sheet" onClick={() => setOpen(false)}>
      <div className="sheet__panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">🧺 Mon panier</h3>
          <button className="btn-ghost" onClick={() => setOpen(false)}>
            Fermer
          </button>
        </div>

        {items.length === 0 ? (
          <div className="text-muted mt-2">Votre panier est vide.</div>
        ) : (
          <>
            <div className="mt-2" style={{ display: "grid", gap: ".6rem" }}>
              {items.map((it) => (
                <div key={it.sku} className="card" style={{ padding: ".6rem" }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{it.title}</div>
                      <div className="text-sm text-muted">{it.category}</div>
                      <div className="text-sm">{Number(it.priceXof).toLocaleString()} XOF</div>
                    </div>
                    <div className="flex items-center" style={{ gap: ".4rem" }}>
                      <input
                        className="input"
                        type="number"
                        min={1}
                        value={it.qty}
                        onChange={(e) => updateQty(it.sku, Number(e.target.value))}
                        style={{ width: "74px" }}
                      />
                      <button className="btn-ghost" onClick={() => removeItem(it.sku)}>
                        Suppr.
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-3">
              <div className="font-semibold">Total</div>
              <div className="font-semibold">{totals.subtotal.toLocaleString()} XOF</div>
            </div>

            <div className="actions mt-3">
              <button className="btn-ghost" onClick={clear}>Vider</button>
              <Link className="btn" to="/checkout" onClick={() => setOpen(false)}>
                Commander / Réserver
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
