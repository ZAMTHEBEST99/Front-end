// src/components/Navbar.jsx
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useCart } from "../context/useCart";       // ✅ pour le bouton Panier
import CartButton from "./CartButton";              // ✅ bouton panier (compteur)

export default function Navbar() {
  const { user, logout } = useAuth();
  const { setOpen: openCart, items } = useCart();   // ✅ ouvre le panneau panier
  const [open, setOpen] = useState(false);

  const isOrganizer = user && (user.role === "ORGANIZER" || user.role === "ADMIN");
  const closeSheet = () => setOpen(false);
  const cartCount = items.reduce((s, p) => s + p.qty, 0);

  return (
    <>
      {/* Barre du haut */}
      <nav className="nav">
        <div className="container nav__row">
          {/* Marque / logo */}
          <Link to="/" className="nav__brand flex items-center" style={{ gap: ".5rem" }}>
            <span style={{ fontSize: "1.1rem" }}>🎟️</span>
            <span className="text-lg font-semibold">Event Manager</span>
          </Link>

          {/* Liens desktop */}
          <div className="nav__links">
            <NavLink to="/events" className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}>
              Événements
            </NavLink>

            {user && (
              <NavLink to="/reservations" className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}>
                Mes réservations
              </NavLink>
            )}

            {isOrganizer && (
              <NavLink to="/events/new" className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}>
                Créer
              </NavLink>
            )}

            <NavLink to="/nos-offres" className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}>
              Nos Offres
            </NavLink>

            {/* ✅ Présentation remis dans le bloc de liens */}
            <NavLink to="/presentation" className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}>
              Présentation
            </NavLink>
          </div>

          {/* Actions à droite (desktop) */}
          <div className="flex items-center" style={{ gap: ".5rem" }}>
            {/* ✅ Bouton Panier visible partout */}
            <CartButton />

            {user ? (
              <>
                <span className="text-sm text-muted hidden-sm">
                  {user.name} ({user.role})
                </span>
                <button className="btn" onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <Link className="btn-ghost text-sm" to="/login">Login</Link>
                <Link className="btn text-sm" to="/register">Register</Link>
              </>
            )}

            {/* Bouton menu mobile */}
            <button className="btn-ghost text-sm" onClick={() => setOpen(true)}>
              Menu
            </button>
          </div>
        </div>
      </nav>

      {/* Panneau mobile (sheet) */}
      {open && (
        <div className="sheet" onClick={closeSheet}>
          <div className="sheet__panel" onClick={(e) => e.stopPropagation()}>
            <Link to="/events" className="nav__link" onClick={closeSheet}>Événements</Link>

            {user && (
              <Link to="/reservations" className="nav__link" onClick={closeSheet}>
                Mes réservations
              </Link>
            )}

            {isOrganizer && (
              <Link to="/events/new" className="nav__link" onClick={closeSheet}>
                Créer
              </Link>
            )}

            <Link to="/nos-offres" className="nav__link" onClick={closeSheet}>
              Nos Offres
            </Link>

            <Link to="/presentation" className="nav__link" onClick={closeSheet}>
              Présentation
            </Link>

            {/* ✅ Accès direct au panier depuis le menu mobile */}
            <button
              className="btn-ghost mt-2"
              onClick={() => {
                closeSheet();
                openCart(true);
              }}
            >
              Panier {cartCount > 0 ? `(${cartCount})` : ""}
            </button>

            <div className="mt-3">
              {user ? (
                <button
                  className="btn w-full"
                  onClick={() => {
                    logout();
                    closeSheet();
                  }}
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="btn w-full" onClick={closeSheet}>Login</Link>
                  <Link to="/register" className="btn-ghost w-full mt-2" onClick={closeSheet}>Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
