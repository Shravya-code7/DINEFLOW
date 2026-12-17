import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const sections = [
    {
      title: 'Menu Management',
      description: 'Add, edit and manage food items',
      icon: '🍽️',
      path: '/admin/menu',
    },
    {
      title: 'Table Management',
      description: 'Manage restaurant tables',
      icon: '🪑',
      path: '/admin/tables',
    },
    {
      title: 'Staff Management',
      description: 'Manage restaurant staff',
      icon: '👥',
      path: '/admin/staff',
    },
    {
      title: 'Inventory Management',
      description: 'Track stock and ingredients',
      icon: '📦',
      path: '/admin/inventory',
    },
    {
      title: 'Sales Management',
      description: 'View sales and revenue',
      icon: '📊',
      path: '/admin/sales',
    },
  ];

  return (
    <div className="admin-dashboard">
      <h1>Restaurant Administration</h1>
      <p>Welcome to DineFlow Admin Dashboard</p>

      <div className="admin-grid">
        {sections.map((section) => (
          <Link
            to={section.path}
            className="admin-card"
            key={section.title}
          >
            <span>{section.icon}</span>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}