const mongoose = require('mongoose');

const ORDER_STATUSES = ['Pending', 'Preparing', 'Ready', 'Served'];

const orderItemSchema = new mongoose.Schema(
  {
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: [0, 'Price cannot be negative'] },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1'],
      max: [50, 'Quantity cannot exceed 50'],
    },
    notes: { type: String, trim: true, maxlength: [200, 'Item note is too long'], default: '' },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    kotNumber: { type: String, required: true, unique: true, index: true },
    table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
    tableNumber: { type: Number, required: true }, // snapshot for fast display
    items: {
      type: [orderItemSchema],
      validate: [(arr) => arr.length > 0, 'Order must contain at least one item'],
    },
    specialInstructions: {
      type: String,
      trim: true,
      maxlength: [300, 'Special instructions are too long'],
      default: '',
    },
    status: { type: String, enum: ORDER_STATUSES, default: 'Pending', index: true },
    totalAmount: { type: Number, required: true, min: 0 }, // food subtotal (billing module can use it)
    waiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    waiterName: { type: String, trim: true, default: 'Waiter' },
  },
  { timestamps: true }
);

orderSchema.index({ createdAt: -1 });

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

module.exports = Order;
module.exports.ORDER_STATUSES = ORDER_STATUSES;