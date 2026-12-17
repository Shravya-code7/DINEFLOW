
import http from './http.js';

export const getMenu = () => http.get('/admin/menu');
export const addMenuItem = (data) => http.post('/admin/menu', data);
export const updateMenuItem = (id, data) =>
  http.put(`/admin/menu/${id}`, data);
export const deleteMenuItem = (id) =>
  http.delete(`/admin/menu/${id}`);

export const getTables = () => http.get('/admin/tables');
export const addTable = (data) => http.post('/admin/tables', data);
export const updateTable = (id, data) =>
  http.put(`/admin/tables/${id}`, data);
export const deleteTable = (id) =>
  http.delete(`/admin/tables/${id}`);

export const getStaff = () => http.get('/admin/staff');
export const addStaff = (data) => http.post('/admin/staff', data);
export const updateStaff = (id, data) =>
  http.put(`/admin/staff/${id}`, data);
export const deleteStaff = (id) =>
  http.delete(`/admin/staff/${id}`);

export const getInventory = () => http.get('/admin/inventory');
export const addInventory = (data) =>
  http.post('/admin/inventory', data);
export const updateInventory = (id, data) =>
  http.put(`/admin/inventory/${id}`, data);
export const deleteInventory = (id) =>
  http.delete(`/admin/inventory/${id}`);

export const getSales = () => http.get('/admin/sales');
