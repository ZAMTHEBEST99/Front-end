import { useEffect, useState } from "react";
import API from "../api";

export default function MyReservations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await API.get("/reservations/mine");
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    (async () => {
      try { await load(); } finally { setLoading(false); }
    })();
  }, []);

  const cancel = async (id) => {
    await API.delete(`/reservations/${id}`);
    await load();
  };

  return (
    <div className="page container">
      <h1 className="text-lg font-semibold mb-4">Mes réservations</h1>

      {loading && <div className="text-muted">Chargement…</div>}

      {!loading && items.length === 0 && (
        <div className="section">Aucune réservation.</div>
      )}

      {!loading && items.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Événement</th>
              <th>Date</th>
              <th>Places</th>
              <th>Statut</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id || r._id}>
                <td data-label="Événement">{r.event?.title}</td>
                <td data-label="Date">{r.event?.date ? new Date(r.event.date).toLocaleString() : ""}</td>
                <td data-label="Places">{r.seats}</td>
                <td data-label="Statut">{r.status} — {r.paymentStatus}</td>
                <td data-label="">
                  <button onClick={() => cancel(r.id || r._id)} className="btn-ghost">Annuler</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
