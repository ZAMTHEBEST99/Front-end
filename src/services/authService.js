// src/services/authService.js
import API from "../api";

export const authService = {
  register: (payload) => API.post("/auth/register", payload).then(r => r.data),
  login:    (payload) => API.post("/auth/login", payload).then(r => r.data),
  me:               () => API.get ("/auth/me").then(r => r.data),
  logout:           () => API.post("/auth/logout").then(r => r.data),

  // Optionnel: changement de mot de passe / demande reset
  changePassword: (payload) => API.post("/auth/change-password", payload).then(r => r.data),
  requestReset:   (payload) => API.post("/auth/request-reset", payload).then(r => r.data),
  resetPassword:  (payload) => API.post("/auth/reset-password", payload).then(r => r.data),
};
