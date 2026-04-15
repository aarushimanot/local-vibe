import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
});

// Attach JWT from localStorage on every request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('lv_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => Promise.reject(error));

// ── Events (public) ──────────────────────────────────────────────────────────
export const getEvents = (params) => api.get('/events', { params });
export const getFeaturedEvents = () => api.get('/events/featured');
export const getEvent = (id) => api.get(`/events/${id}`);
export const deleteEvent = (id) => api.delete(`/events/${id}`);

// ── Events (organiser) ───────────────────────────────────────────────────────
export const createEvent = (data) => api.post('/events', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const getMyEvents = () => api.get('/events/mine');

// ── Events (admin) ───────────────────────────────────────────────────────────
export const getAllEventsAdmin = (status) => api.get('/events/admin/all', { params: status ? { status } : {} });
export const approveEvent = (id) => api.patch(`/events/${id}/approve`);
export const rejectEvent = (id, reason) => api.patch(`/events/${id}/reject`, { reason });

// ── Auth ──────────────────────────────────────────────────────────────────────
export const loginUser = (data) => api.post('/auth/login', data);
export const registerUser = (data) => api.post('/auth/register', data);
export const getMe = () => api.get('/auth/me');

// ── RSVP ──────────────────────────────────────────────────────────────────────
export const toggleRSVP = (eventId) => api.post(`/rsvp/${eventId}`);
export const getRSVPStatus = (eventId) => api.get(`/rsvp/${eventId}/status`);

// ── Bookings (user) ───────────────────────────────────────────────────────────
export const createBooking = (eventId, tickets) => api.post(`/bookings/${eventId}`, { tickets });
export const getMyBookings = () => api.get('/bookings/mine');

export default api;
