import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { Navigate } from "react-router-dom";

export default function Login() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");

  if (user) return <Navigate to="/" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setSubmitting(true);
    try {
      await login(form);
    } catch (e) {
      setErr(e?.response?.data?.message || "Échec de connexion");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page container">
      <div className="section" style={{maxWidth: 420, margin: "0 auto"}}>
        <h1 className="text-lg font-semibold mb-2">Connexion</h1>
        <form onSubmit={onSubmit} className="form">
          <input
            className="input"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="Mot de passe"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          {err && <div className="text-sm" style={{color:"#b91c1c"}}>{err}</div>}
          <button disabled={submitting} className="btn">
            {submitting ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
