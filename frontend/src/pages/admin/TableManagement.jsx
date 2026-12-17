import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  getTables,
  addTable,
  deleteTable,
} from '../../api/adminApi.js';

export default function TableManagement() {
  const [tables, setTables] = useState([]);
  const [form, setForm] = useState({
    number: '',
    capacity: '',
    status: 'Available',
  });

  const loadTables = async () => {
    try {
      const response = await getTables();
      setTables(response.data.data);
    } catch {
      toast.error('Could not load tables');
    }
  };
useEffect(() => {
  const fetchTables = async () => {
    try {
      const response = await getTables();
      setTables(response.data.data);
    } catch {
      toast.error('Could not load tables');
    }
  };

  fetchTables();
}, []);
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addTable({
        number: Number(form.number),
        capacity: Number(form.capacity),
        status: form.status,
      });

      toast.success('Table added successfully');

      setForm({
        number: '',
        capacity: '',
        status: 'Available',
      });

      loadTables();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTable(id);
      toast.success('Table deleted');
      loadTables();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Table Management</h1>
      <p>Add and manage restaurant tables.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          min="1"
          placeholder="Table Number"
          value={form.number}
          onChange={(e) =>
            setForm({ ...form, number: e.target.value })
          }
          required
        />

        <input
          type="number"
          min="1"
          placeholder="Capacity"
          value={form.capacity}
          onChange={(e) =>
            setForm({ ...form, capacity: e.target.value })
          }
          required
        />

        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Reserved">Reserved</option>
        </select>

        <button type="submit">Add Table</button>
      </form>

      <h2>Restaurant Tables ({tables.length})</h2>

      {tables.map((table) => (
        <div className="admin-card" key={table._id}>
          <h3>Table {table.number}</h3>
          <p>Capacity: {table.capacity}</p>
          <p>Status: {table.status}</p>

          <button onClick={() => handleDelete(table._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}