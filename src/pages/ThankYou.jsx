// src/pages/ThankYou.jsx
import { Link } from "react-router-dom";

export default function ThankYou() {
  return (
    <div className="page container center">
      <div className="section" style={{ maxWidth: 520 }}>
        <h1 className="text-lg font-semibold">🎉 Merci !</h1>
        <p className="text-muted">
          Votre demande a bien été envoyée. Nous revenons vers vous sous 24h ouvrées.
        </p>
        <div className="actions mt-3">
          <Link className="btn" to="/nos-offres">Retour aux offres</Link>
          <Link className="btn-ghost" to="/">Accueil</Link>
        </div>
      </div>
    </div>
  );
}
