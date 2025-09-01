// src/services/reservationsService.js
import API from "../api";

export const reservationsService = {
  // Réserver des places pour un event
  create: (payload) => API.post("/reservations", payload).then(r => r.data),
  // Mes réservations
  mine:   ()        => API.get ("/reservations/me").then(r => r.data),
  // Détail / annulation si prévu côté API
  getById:(id)      => API.get (`/reservations/${id}`).then(r => r.data),
  cancel: (id)      => API.post(`/reservations/${id}/cancel`).then(r => r.data),
};
