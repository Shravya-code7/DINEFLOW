
const asyncHandler = require('../utils/asyncHandler');
const MenuItem = require('./MenuItem');
const Table = require('./Table');
const Staff = require('./Staff');
const Inventory = require('./Inventory');
const Order = require('../models/Order');

// Reusable CRUD functions
const createHandlers = (Model) => ({
  getAll: asyncHandler(async (req, res) => {
    const items = await Model.find().sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  }),

  create: asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    res.status(201).json({ success: true, data: item });
  }),

  update: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    res.json({ success: true, data: item });
  }),

  remove: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    res.json({ success: true, message: 'Deleted successfully' });
  }),
});

exports.menu = createHandlers(MenuItem);
exports.tables = createHandlers(Table);
exports.staff = createHandlers(Staff);
exports.inventory = createHandlers(Inventory);

// Sales summary
exports.getSales = asyncHandler(async (req, res) => {
  const sales = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$totalAmount' },
      },
    },
  ]);

  res.json({
    success: true,
    data: sales[0] || { totalOrders: 0, totalRevenue: 0 },
  });
});
