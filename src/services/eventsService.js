// src/services/eventsService.js
import API from "../api";

export const eventsService = {
  list:      (params) => API.get("/events", { params }).then(r => r.data),
  getById:   (id)     => API.get(`/events/${id}`).then(r => r.data),
  create:    (payload)=> API.post("/events", payload).then(r => r.data),
  update:    (id,p)   => API.put(`/events/${id}`, p).then(r => r.data),
  remove:    (id)     => API.delete(`/events/${id}`).then(r => r.data),

  // Utiles : recherche / pagination
  search:    (q, page=1, limit=10) =>
              API.get("/events", { params: { q, page, limit } }).then(r => r.data),
};
