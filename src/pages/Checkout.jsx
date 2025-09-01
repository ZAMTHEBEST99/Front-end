// src/pages/Checkout.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";
import API from "../api";

export default function Checkout() {
  const { items, totals, clear } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    desiredDate: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Votre panier est vide.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = { customer: form, items, totalXof: totals.subtotal };

      try {
        await API.post("/orders", payload);
      } catch {
        // Si l'API n'est pas prête, on simule le succès côté front
      }

      clear();
      navigate("/merci");
    } catch {
      setError("Impossible d'envoyer la commande. Réessayez.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page container">
      <div className="grid grid-2 gap-4">
        <form onSubmit={submit} className="section form" style={{ alignSelf: "start" }}>
          <h1 className="text-lg font-semibold">Commander / Réserver</h1>
          {error && <div className="text-sm" style={{ color: "crimson" }}>{error}</div>}

          <div className="form__grid">
            <div className="field">
              <label>Nom</label>
              <input className="input" value={form.name}
                     onChange={(e)=>setForm({...form, name:e.target.value})} required />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" className="input" value={form.email}
                     onChange={(e)=>setForm({...form, email:e.target.value})} required />
            </div>
          </div>

          <div className="form__grid">
            <div className="field">
              <label>Téléphone</label>
              <input className="input" value={form.phone}
                     onChange={(e)=>setForm({...form, phone:e.target.value})} />
            </div>
            <div className="field">
              <label>Date souhaitée</label>
              <input type="date" className="input" value={form.desiredDate}
                     onChange={(e)=>setForm({...form, desiredDate:e.target.value})} />
            </div>
          </div>

          <div className="field">
            <label>Notes</label>
            <textarea className="textarea" rows={4} value={form.notes}
                      onChange={(e)=>setForm({...form, notes:e.target.value})} />
            <small className="text-muted">Détaillez votre besoin : format, lieu, quantité…</small>
          </div>

          <div className="actions">
            <button className="btn" disabled={submitting}>
              {submitting ? "Envoi…" : "Valider la demande"}
            </button>
          </div>
        </form>

        <div className="section">
          <h2 className="font-semibold">Récapitulatif</h2>
          {items.length === 0 ? (
            <p className="text-muted mt-2">Aucun article.</p>
          ) : (
            <>
              <div className="mt-2" style={{ display: "grid", gap: ".5rem" }}>
                {items.map((it) => (
                  <div key={it.sku} className="card" style={{ padding: ".6rem" }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{it.title}</div>
                        <div className="text-sm text-muted">
                          {it.category} — x{it.qty}
                        </div>
                      </div>
                      <div className="font-semibold">
                        {(Number(it.priceXof) * it.qty).toLocaleString()} XOF
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-3">
                <div className="font-semibold">Total</div>
                <div className="font-semibold">{totals.subtotal.toLocaleString()} XOF</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
