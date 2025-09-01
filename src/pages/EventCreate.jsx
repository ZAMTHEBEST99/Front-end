import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function EventCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    city: "",
    country: "",
    capacity: 100,
    priceXof: 0,
  });
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setSaving(true);
    try {
      await API.post("/events", form);
      navigate("/events");
    } catch (e) {
      setErr(e?.response?.data?.message || "Création impossible");
    } finally {
      setSaving(false);
    }
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="page container">
      <header className="hero mb-5">
        <h1>Créer un événement</h1>
        <p className="text-muted">Publie un nouvel événement public.</p>
      </header>

      <section className="section">
        {err && <div className="text-sm" style={{color:"#b91c1c"}}>{err}</div>}

        <form className="form" onSubmit={submit}>
          <div className="form__grid">
            <div className="field">
              <label htmlFor="title">Titre</label>
              <input id="title" className="input" value={form.title} onChange={(e)=>set("title", e.target.value)} required />
            </div>

            <div className="field">
              <label htmlFor="date">Date & heure</label>
              <input id="date" type="datetime-local" className="input" value={form.date} onChange={(e)=>set("date", e.target.value)} required />
            </div>

            <div className="field" style={{gridColumn:"1 / -1"}}>
              <label htmlFor="desc">Description</label>
              <textarea id="desc" className="textarea" rows={4} value={form.description} onChange={(e)=>set("description", e.target.value)} />
            </div>

            <div className="field">
              <label htmlFor="city">Ville</label>
              <input id="city" className="input" value={form.city} onChange={(e)=>set("city", e.target.value)} />
            </div>

            <div className="field">
              <label htmlFor="country">Pays</label>
              <input id="country" className="input" value={form.country} onChange={(e)=>set("country", e.target.value)} />
            </div>

            <div className="field">
              <label htmlFor="capacity">Capacité</label>
              <input id="capacity" type="number" min="1" className="input" value={form.capacity} onChange={(e)=>set("capacity", Number(e.target.value))} />
            </div>

            <div className="field">
              <label htmlFor="price">Prix (XOF)</label>
              <input id="price" type="number" min="0" className="input" value={form.priceXof} onChange={(e)=>set("priceXof", Number(e.target.value))} />
            </div>
          </div>

          <div className="actions mt-3">
            <button className="btn" disabled={saving}>{saving ? "Enregistrement…" : "Enregistrer"}</button>
            <button className="btn-ghost" type="button" onClick={()=>setForm({title:"",description:"",date:"",city:"",country:"",capacity:100,priceXof:0})}>Réinitialiser</button>
          </div>
        </form>
      </section>
    </div>
  );
}
