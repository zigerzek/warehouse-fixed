import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create();

const friendlyError = (err) => {
  if (!err.response) {
    return 'Не вдалося підключитися до сервера. Перевірте що бекенд запущено.';
  }
  const status = err.response.status;
  if (status === 502 || status === 503 || status === 504) {
    return `Сервер недоступний (${status}). Запустіть бекенд і спробуйте знову.`;
  }
  if (status === 404) return 'Запис не знайдено (404).';
  if (status === 400) {
    const d = err.response.data;
    return d?.message || d?.error || 'Невірні дані запиту (400).';
  }
  if (status === 500) return 'Внутрішня помилка сервера (500).';
  const msg = err.response.data?.message || err.response.data?.error || err.message;
  return `[${status}] ${msg}`;
};

api.interceptors.response.use(
  r => r,
  err => Promise.reject(new Error(friendlyError(err)))
);

export const inventoryApi = {
  getAll:      ()         => api.get('/inventory').then(r => r.data),
  getById:     (id)       => api.get(`/inventory/${id}`).then(r => r.data),
  create:      (fd)       => api.post('/register', fd).then(r => r.data),
  update:      (id, data) => api.put(`/inventory/${id}`, data).then(r => r.data),
  updatePhoto: (id, fd)   => api.put(`/inventory/${id}/photo`, fd).then(r => r.data),
  delete:      (id)       => api.delete(`/inventory/${id}`).then(r => r.data),
  getPhotoUrl: (id, bust) => `${API_BASE}/inventory/${id}/photo${bust ? `?t=${Date.now()}` : ''}`,
};
