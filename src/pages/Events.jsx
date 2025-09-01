import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import { useAuth } from "../context/useAuth";

export default function Events() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get("/events");
        setEvents(Array.isArray(data) ? data : []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page container">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-lg font-semibold">Événements</h1>
        {(user?.role === "ORGANIZER" || user?.role === "ADMIN") && (
          <Link to="/events/new" className="btn">Créer un événement</Link>
        )}
      </div>

      {loading && <div className="text-muted">Chargement…</div>}

      {!loading && events.length === 0 && <EmptyState />}

      {!loading && events.length > 0 && (
        <div className="cards">
          {events.map((e) => (
            <article key={e._id || e.id} className="card card--hover">
              <div style={{padding:"1rem"}}>
                <h3 className="text-lg font-semibold">{e.title}</h3>
                <p className="text-sm text-muted mt-1">
                  {[e.city, e.country].filter(Boolean).join(" • ")}
                </p>
                <p className="text-sm text-muted">
                  {e.date ? new Date(e.date).toLocaleString() : ""}
                </p>
                {e.description && <p className="mt-2">{e.description}</p>}
                {typeof e.priceXof === "number" && (
                  <div className="mt-3 flex items-center justify-between">
                    <span className="badge">{e.priceXof > 0 ? `${e.priceXof} XOF` : "Gratuit"}</span>
                    <button className="btn">Réserver</button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="section">
      <p>Aucun événement pour l’instant.</p>
      <p className="text-sm text-muted mt-1">Demande à un organisateur d’en créer un.</p>
    </div>
  );
}
