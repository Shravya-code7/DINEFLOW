
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  getMenu,
  addMenuItem,
  deleteMenuItem,
} from '../../api/adminApi.js';

export default function MenuManagement() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
  });

  const loadMenu = async () => {
    try {
      const response = await getMenu();
      setItems(response.data.data);
    } catch {
      toast.error('Could not load menu');
    }
  };

  useEffect(() => {
  const fetchMenu = async () => {
    try {
      const response = await getMenu();
      setItems(response.data.data);
    } catch {
      toast.error('Could not load menu');
    }
  };

  fetchMenu();
}, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addMenuItem({
        ...form,
        price: Number(form.price),
      });

      toast.success('Menu item added!');
      setForm({
        name: '',
        category: '',
        price: '',
        description: '',
      });
      loadMenu();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMenuItem(id);
      toast.success('Menu item deleted');
      loadMenu();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Menu Management</h1>
      <p>Add and manage restaurant food items.</p>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Food name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />

        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
          required
        />

        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
          required
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">Add Menu Item</button>
      </form>

      <h2>Menu Items ({items.length})</h2>

      {items.map((item) => (
        <div className="admin-card" key={item._id}>
          <h3>{item.name}</h3>
          <p>{item.category} · ₹{item.price}</p>
          <p>{item.description}</p>
          <button onClick={() => handleDelete(item._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
