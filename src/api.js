// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`,
  withCredentials: true, // indispensable pour les cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔹 Intercepteur pour gérer automatiquement les erreurs
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      // Si la session a expiré, on redirige
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;
