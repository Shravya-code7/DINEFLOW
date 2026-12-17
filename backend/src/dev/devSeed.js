require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const { MenuItem, Table } = require('./stubModels');
const Order = require('../models/Order');
const Counter = require('../models/Counter');

const menuItems = [
  { name: 'Paneer Tikka', category: 'Starters', price: 240, description: 'Char-grilled cottage cheese marinated in spiced yogurt.' },
  { name: 'Veg Spring Rolls', category: 'Starters', price: 180, description: 'Crispy rolls filled with seasoned vegetables.' },
  { name: 'Chicken 65', category: 'Starters', price: 280, description: 'Spicy deep-fried chicken with curry leaves.', available: false },
  { name: 'Butter Chicken', category: 'Main Course', price: 350, description: 'Tender chicken in a rich tomato-butter gravy.' },
  { name: 'Paneer Butter Masala', category: 'Main Course', price: 290, description: 'Soft paneer cubes in creamy tomato gravy.' },
  { name: 'Veg Biryani', category: 'Main Course', price: 260, description: 'Fragrant basmati rice cooked with vegetables and spices.' },
  { name: 'Chicken Biryani', category: 'Main Course', price: 320, description: 'Layered basmati rice with marinated chicken.' },
  { name: 'Dal Makhani', category: 'Main Course', price: 240, description: 'Slow-cooked black lentils finished with butter and cream.' },
  { name: 'Butter Naan', category: 'Breads', price: 60, description: 'Soft tandoor-baked bread brushed with butter.' },
  { name: 'Garlic Naan', category: 'Breads', price: 70, description: 'Naan topped with fresh garlic and coriander.' },
  { name: 'Gulab Jamun', category: 'Desserts', price: 120, description: 'Warm milk dumplings soaked in rose-scented syrup.' },
  { name: 'Chocolate Brownie', category: 'Desserts', price: 160, description: 'Fudgy brownie served warm.' },
  { name: 'Masala Chai', category: 'Beverages', price: 60, description: 'Indian spiced milk tea.' },
  { name: 'Fresh Lime Soda', category: 'Beverages', price: 90, description: 'Sweet or salted, freshly squeezed.' },
  { name: 'Mango Lassi', category: 'Beverages', price: 110, description: 'Chilled yogurt drink blended with mango.' },
];

const tables = [
  { number: 1, capacity: 2, status: 'Available' },
  { number: 2, capacity: 2, status: 'Occupied' },
  { number: 3, capacity: 4, status: 'Available' },
  { number: 4, capacity: 4, status: 'Reserved' },
  { number: 5, capacity: 4, status: 'Available' },
  { number: 6, capacity: 6, status: 'Occupied' },
  { number: 7, capacity: 6, status: 'Available' },
  { number: 8, capacity: 8, status: 'Available' },
];

const seed = async () => {
  await connectDB();

  await Promise.all([
    MenuItem.deleteMany({}),
    Table.deleteMany({}),
    Order.deleteMany({}),
    Counter.deleteMany({}),
  ]);

  await MenuItem.insertMany(menuItems);
  await Table.insertMany(tables);

  console.log(`Seeded ${menuItems.length} menu items and ${tables.length} tables.`);
  console.log('Orders and KOT counter were reset.');
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});