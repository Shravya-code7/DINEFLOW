import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getSales } from '../../api/adminApi.js';

export default function SalesManagement() {
  const [sales, setSales] = useState({
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const loadSales = async () => {
      try {
        const response = await getSales();
        setSales(response.data.data);
      } catch {
        toast.error('Could not load sales data');
      }
    };

    loadSales();
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Sales Management</h1>
      <p>Restaurant sales overview.</p>

      <div className="admin-grid">
        <div className="admin-card">
          <h2>Total Orders</h2>
          <h1>{sales.totalOrders}</h1>
        </div>

        <div className="admin-card">
          <h2>Total Revenue</h2>
          <h1>₹{sales.totalRevenue}</h1>
        </div>
      </div>
    </div>
  );
}