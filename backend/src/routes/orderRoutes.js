const express = require('express');
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');
const validateOrder = require('../middleware/validateOrder');
const { protect, authorize } = require('../middleware/orderAuth');

const router = express.Router();

router.use(protect);

router.post('/', authorize('waiter', 'admin'), validateOrder, createOrder);
router.get('/', authorize('waiter', 'kitchen', 'admin'), getOrders);
router.get('/:id', authorize('waiter', 'kitchen', 'admin'), getOrderById);
router.patch('/:id/status', authorize('kitchen', 'waiter', 'admin'), updateOrderStatus);

module.exports = router;