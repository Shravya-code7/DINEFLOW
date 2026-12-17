import http from './http.js';

// Works whether the server wraps data as { data: ... } or returns it directly.
const unwrap = (res) => (res.data && res.data.data !== undefined ? res.data.data : res.data);

// Provided by teammates' modules (and by the dev stub while testing alone)
export const getMenu = () => http.get('/menu').then(unwrap);
export const getTables = () => http.get('/tables').then(unwrap);

// Module 4
export const createOrder = (payload) => http.post('/orders', payload).then(unwrap);
export const getOrders = (params = {}) => http.get('/orders', { params }).then(unwrap);
export const getOrder = (id) => http.get(`/orders/${id}`).then(unwrap);
export const updateOrderStatus = (id, status) =>
  http.patch(`/orders/${id}/status`, { status }).then(unwrap);