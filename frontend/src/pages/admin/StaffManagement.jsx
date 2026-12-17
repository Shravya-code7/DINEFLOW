import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  getStaff,
  addStaff,
  deleteStaff,
} from '../../api/adminApi.js';

export default function StaffManagement() {
  const [staff, setStaff] = useState([]);

  const [form, setForm] = useState({
    name: '',
    role: '',
    phone: '',
    email: '',
    salary: '',
  });

  const loadStaff = async () => {
    try {
      const response = await getStaff();
      setStaff(response.data.data);
    } catch {
      toast.error('Could not load staff');
    }
  };
useEffect(() => {
  const fetchStaff = async () => {
    try {
      const response = await getStaff();
      setStaff(response.data.data);
    } catch {
      toast.error('Could not load staff');
    }
  };

  fetchStaff();
}, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addStaff({
        ...form,
        salary: Number(form.salary || 0),
      });

      toast.success('Staff added successfully');

      setForm({
        name: '',
        role: '',
        phone: '',
        email: '',
        salary: '',
      });

      loadStaff();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStaff(id);
      toast.success('Staff deleted');
      loadStaff();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Staff Management</h1>
      <p>Add and manage restaurant staff.</p>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Staff Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />

        <input
          placeholder="Role"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
          required
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="number"
          min="0"
          placeholder="Salary"
          value={form.salary}
          onChange={(e) =>
            setForm({ ...form, salary: e.target.value })
          }
        />

        <button type="submit">Add Staff</button>
      </form>

      <h2>Staff Members ({staff.length})</h2>

      {staff.map((person) => (
        <div className="admin-card" key={person._id}>
          <h3>{person.name}</h3>
          <p>Role: {person.role}</p>
          <p>Phone: {person.phone}</p>
          <p>Email: {person.email}</p>
          <p>Salary: ₹{person.salary}</p>

          <button onClick={() => handleDelete(person._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}