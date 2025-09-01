import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "ORGANIZER",
  });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Inscription impossible");
    }
  };

  return (
    <div className="page container">
      <div className="section" style={{maxWidth: 520, margin: "0 auto"}}>
        <h1 className="text-lg font-semibold mb-2">Créer un compte</h1>
        {error && <div className="text-sm" style={{color:"#b91c1c"}}>{error}</div>}

        <form onSubmit={submit} className="form">
          <div className="field">
            <label className="block text-sm mb-1">Nom</label>
            <input className="input" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} required />
          </div>

          <div className="field">
            <label className="block text-sm mb-1">Email</label>
            <input type="email" className="input" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} required />
          </div>

          <div className="field">
            <label className="block text-sm mb-1">Mot de passe</label>
            <input type="password" className="input" value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})} required />
          </div>

          <div className="field">
            <label className="block text-sm mb-1">Rôle</label>
            <select className="select" value={form.role} onChange={(e)=>setForm({...form, role: e.target.value})}>
              <option value="ORGANIZER">Organisateur</option>
              <option value="USER">Participant</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <button className="btn">S'inscrire</button>
          <p className="text-sm text-muted mt-1">
            Déjà un compte ? <Link className="link" to="/login">Se connecter</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
