import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="container py-8">Chargement…</div>;
  if (!user) return <Navigate to="/login" replace />;

  if (role && user?.role !== role) {
    return <div className="container py-8 text-muted">Accès refusé (rôle requis : {role}).</div>;
  }

  return children;
}

