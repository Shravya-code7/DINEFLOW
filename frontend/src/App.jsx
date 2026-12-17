
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import PlaceOrder from './pages/waiter/PlaceOrder.jsx';
import KotView from './pages/waiter/KotView.jsx';
import KotList from './pages/waiter/KotList.jsx';

import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import MenuManagement from './pages/admin/MenuManagement.jsx';
import TableManagement from './pages/admin/TableManagement.jsx';
import StaffManagement from './pages/admin/StaffManagement.jsx';
import InventoryManagement from './pages/admin/InventoryManagement.jsx';
import SalesManagement from './pages/admin/SalesManagement.jsx';

import { ORDER_PATHS } from './routes/orderPaths.js';

export default function App() {
  return (
    <div className="df-app">
      <header className="df-header no-print">
        <div className="df-brand">
          <span className="df-brand-mark">D</span>
          <span>DineFlow</span>
          <small>Restaurant Management</small>
        </div>

        <nav className="df-nav">
          <NavLink to={ORDER_PATHS.place}>New Order</NavLink>
          <NavLink to={ORDER_PATHS.list}>All KOTs</NavLink>
          <NavLink to="/admin">Admin Dashboard</NavLink>
        </nav>
      </header>

      <main className="df-main">
        <Routes>
          {/* Default route */}
          <Route
            path="/"
            element={<Navigate to={ORDER_PATHS.place} replace />}
          />

          {/* Waiter Module */}
          <Route
            path={ORDER_PATHS.place}
            element={<PlaceOrder />}
          />
          <Route
            path={ORDER_PATHS.list}
            element={<KotList />}
          />
          <Route
            path={ORDER_PATHS.kotRoute}
            element={<KotView />}
          />

          {/* Admin Module */}
          <Route
            path="/admin"
            element={<AdminDashboard />}
          />
          <Route
            path="/admin/menu"
            element={<MenuManagement />}
          />
          <Route
            path="/admin/tables"
            element={<TableManagement />}
          />
          <Route
            path="/admin/staff"
            element={<StaffManagement />}
          />
          <Route
            path="/admin/inventory"
            element={<InventoryManagement />}
          />
          <Route
            path="/admin/sales"
            element={<SalesManagement />}
          />

          {/* Unknown routes */}
          <Route
            path="*"
            element={<Navigate to={ORDER_PATHS.place} replace />}
          />
        </Routes>
      </main>

      <Toaster
        position="top-right"
        toastOptions={{ duration: 3500 }}
      />
    </div>
  );
}
