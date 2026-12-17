const mongoose = require('mongoose');
const Order = require('../models/Order');
const { ORDER_STATUSES } = require('../models/Order');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const generateKotNumber = require('../utils/generateKotNumber');
const { emitNewOrder, emitStatusChanged } = require('../utils/orderEvents');

const OBJECT_ID = /^[0-9a-fA-F]{24}$/;
const round2 = (n) => Math.round(n * 100) / 100;

// Teammates own these models. We look them up by name when a request arrives.
const getMenuItemModel = () => mongoose.model('MenuItem');
const getTableModel = () => mongoose.model('Table');

// POST /api/orders
const createOrder = asyncHandler(async (req, res) => {
  const { table: tableId, items, specialInstructions } = req.body;
  const MenuItem = getMenuItemModel();
  const Table = getTableModel();

  // 1. Table must exist
  const table = await Table.findById(tableId);
  if (!table) throw new AppError('Selected table was not found', 404);

  // 2. Merge duplicate lines (same dish added twice)
  const merged = new Map();
  items.forEach((item) => {
    const key = String(item.menuItem);
    const note = (item.notes || '').trim();
    const existing = merged.get(key);
    if (existing) {
      existing.quantity += Number(item.quantity);
      if (note) existing.notes = existing.notes ? `${existing.notes}, ${note}` : note;
    } else {
      merged.set(key, { quantity: Number(item.quantity), notes: note });
    }
  });

  // 3. Load real menu data (name, price, availability) from the database
  const menuDocs = await MenuItem.find({ _id: { $in: [...merged.keys()] } });
  const menuMap = new Map(menuDocs.map((doc) => [String(doc._id), doc]));

  const orderItems = [];
  for (const [id, line] of merged) {
    const doc = menuMap.get(id);
    if (!doc) throw new AppError('One of the menu items no longer exists', 404);
    if (doc.available === false) throw new AppError(`"${doc.name}" is currently unavailable`, 400);
    if (line.quantity > 50) throw new AppError(`Quantity for "${doc.name}" cannot exceed 50`, 400);

    orderItems.push({
      menuItem: doc._id,
      name: doc.name,
      price: doc.price,
      quantity: line.quantity,
      notes: line.notes,
    });
  }

  const totalAmount = round2(orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0));

  // 4. Generate KOT number and save
  const kotNumber = await generateKotNumber();
  const order = await Order.create({
    kotNumber,
    table: table._id,
    tableNumber: table.number,
    items: orderItems,
    specialInstructions: specialInstructions || '',
    totalAmount,
    waiter: req.user && req.user._id ? req.user._id : null,
    waiterName: (req.user && req.user.name) || 'Waiter',
  });

  // 5. Tell every connected screen (kitchen etc.) about the new order
  emitNewOrder(order);

  res.status(201).json({
    success: true,
    message: `Order placed. ${kotNumber} generated.`,
    data: order,
  });
});

// GET /api/orders?status=Pending&table=<id>&limit=50
const getOrders = asyncHandler(async (req, res) => {
  const { status, table } = req.query;
  const filter = {};

  if (status) {
    if (!ORDER_STATUSES.includes(status)) {
      throw new AppError(`Status must be one of: ${ORDER_STATUSES.join(', ')}`, 400);
    }
    filter.status = status;
  }
  if (table) {
    if (!OBJECT_ID.test(table)) throw new AppError('Invalid table id', 400);
    filter.table = table;
  }

  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 200);
  const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(limit);

  res.json({ success: true, count: orders.length, data: orders });
});

// GET /api/orders/:id   (id can be the Mongo id OR the KOT number like KOT-0001)
const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  let order = null;

  if (OBJECT_ID.test(id)) {
    order = await Order.findById(id);
  } else if (/^KOT-\d+$/i.test(id)) {
    order = await Order.findOne({ kotNumber: id.toUpperCase() });
  } else {
    throw new AppError('Invalid order id or KOT number', 400);
  }

  if (!order) throw new AppError('Order not found', 404);
  res.json({ success: true, data: order });
});

// PATCH /api/orders/:id/status   body: { "status": "Preparing" }
// Status can only move one step forward: Pending -> Preparing -> Ready -> Served
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};

  if (!OBJECT_ID.test(id)) throw new AppError('Invalid order id', 400);
  if (!ORDER_STATUSES.includes(status)) {
    throw new AppError(`Status must be one of: ${ORDER_STATUSES.join(', ')}`, 400);
  }

  const order = await Order.findById(id);
  if (!order) throw new AppError('Order not found', 404);

  const currentIndex = ORDER_STATUSES.indexOf(order.status);
  const nextStatus = ORDER_STATUSES[currentIndex + 1];

  if (status !== nextStatus) {
    throw new AppError(
      nextStatus
        ? `Invalid change. "${order.status}" can only move to "${nextStatus}".`
        : `This order is already "${order.status}" and cannot change further.`,
      400
    );
  }

  order.status = status;
  await order.save();
  emitStatusChanged(order);

  res.json({ success: true, message: `Order ${order.kotNumber} is now ${status}`, data: order });
});

module.exports = { createOrder, getOrders, getOrderById, updateOrderStatus };