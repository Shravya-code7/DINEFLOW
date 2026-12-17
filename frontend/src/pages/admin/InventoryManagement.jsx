import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  getInventory,
  addInventory,
  deleteInventory,
} from '../../api/adminApi.js';

export default function InventoryManagement() {
  const [items, setItems] = useState([]);

  const [form, setForm] = useState({
    itemName: '',
    category: '',
    quantity: '',
    unit: 'units',
    minimumStock: '5',
  });

  const loadInventory = async () => {
    try {
      const response = await getInventory();
      setItems(response.data.data);
    } catch {
      toast.error('Could not load inventory');
    }
  };

  useEffect(() => {
  const fetchInventory = async () => {
    try {
      const response = await getInventory();
      setItems(response.data.data);
    } catch {
      toast.error('Could not load inventory');
    }
  };

  fetchInventory();
}, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addInventory({
        ...form,
        quantity: Number(form.quantity),
        minimumStock: Number(form.minimumStock),
      });

      toast.success('Inventory item added');

      setForm({
        itemName: '',
        category: '',
        quantity: '',
        unit: 'units',
        minimumStock: '5',
      });

      loadInventory();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteInventory(id);
      toast.success('Inventory item deleted');
      loadInventory();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Inventory Management</h1>
      <p>Track restaurant stock and ingredients.</p>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Item Name"
          value={form.itemName}
          onChange={(e) =>
            setForm({ ...form, itemName: e.target.value })
          }
          required
        />

        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <input
          type="number"
          min="0"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) =>
            setForm({ ...form, quantity: e.target.value })
          }
          required
        />

        <input
          placeholder="Unit (kg, litres, pieces)"
          value={form.unit}
          onChange={(e) =>
            setForm({ ...form, unit: e.target.value })
          }
        />

        <input
          type="number"
          min="0"
          placeholder="Minimum Stock"
          value={form.minimumStock}
          onChange={(e) =>
            setForm({ ...form, minimumStock: e.target.value })
          }
          required
        />

        <button type="submit">Add Inventory Item</button>
      </form>

      <h2>Inventory Items ({items.length})</h2>

      {items.map((item) => (
        <div className="admin-card" key={item._id}>
          <h3>{item.itemName}</h3>
          <p>Category: {item.category}</p>
          <p>Quantity: {item.quantity} {item.unit}</p>
          <p>Minimum Stock: {item.minimumStock}</p>

          {item.quantity <= item.minimumStock && (
            <p>⚠️ Low Stock</p>
          )}

          <button onClick={() => handleDelete(item._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}