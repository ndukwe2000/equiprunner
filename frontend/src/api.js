import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

const api = axios.create({ baseURL: API_BASE, timeout: 20000 });

// Attach token from localStorage on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('er_token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---------- Catalog ----------
export const fetchCategories = () => api.get('/categories').then((r) => r.data);
export const fetchStores = () => api.get('/stores').then((r) => r.data);
export const fetchStore = (id) => api.get(`/stores/${id}`).then((r) => r.data);
export const fetchProducts = (params = {}) => api.get('/products', { params }).then((r) => r.data);

// ---------- Auth ----------
export const registerUser = (body) => api.post('/auth/register', body).then((r) => r.data);
export const loginUser = (body) => api.post('/auth/login', body).then((r) => r.data);
export const fetchMe = () => api.get('/auth/me').then((r) => r.data);

// ---------- Cart ----------
export const fetchCart = () => api.get('/cart').then((r) => r.data);
export const addCartItem = (productId, qty = 1) => api.post('/cart/items', { productId, qty }).then((r) => r.data);
export const patchCartItem = (productId, qty) => api.patch(`/cart/items/${productId}`, { qty }).then((r) => r.data);
export const deleteCartItem = (productId) => api.delete(`/cart/items/${productId}`).then((r) => r.data);
export const clearCartApi = () => api.delete('/cart').then((r) => r.data);

// ---------- Orders ----------
export const placeOrder = (body) => api.post('/orders', body).then((r) => r.data);
export const fetchOrders = () => api.get('/orders').then((r) => r.data);
export const fetchOrder = (id) => api.get(`/orders/${id}`).then((r) => r.data);

export default api;
