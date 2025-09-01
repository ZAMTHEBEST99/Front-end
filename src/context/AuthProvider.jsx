// src/context/AuthProvider.jsx
import { useEffect, useState } from "react";
import API from "../api";
import { AuthContext } from "./auth-context.js";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await API.get("/auth/me");
        if (mounted) setUser(data.user);
      } catch {
        if (mounted) setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const login = async (formData) => {
    const { data } = await API.post("/auth/login", formData);
    setUser(data.user);
  };

  const register = async (formData) => {
    const { data } = await API.post("/auth/register", formData);
    setUser(data.user);
  };

  const logout = async () => {
    try { await API.post("/auth/logout"); } finally { setUser(null); }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
