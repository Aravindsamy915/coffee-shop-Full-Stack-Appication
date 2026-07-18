// Base URL of the backend API. In development this defaults to your
// local backend; in production, set REACT_APP_API_URL in a .env file
// (or your hosting provider's env settings) to the deployed backend URL.
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

export const api = {
  register: (username, email, password) =>
    request('/auth/register', { method: 'POST', body: { username, email, password } }),
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: { email, password } }),
  getMenu: () => request('/menu'),
  getCoffee: (id) => request(`/menu/${id}`),
  placeOrder: (items, token) =>
    request('/orders', { method: 'POST', body: { items }, token }),
  getOrders: (token) => request('/orders', { token }),
  sendContactMessage: (name, email, message) =>
    request('/contact', { method: 'POST', body: { name, email, message } }),
};

export default api;
