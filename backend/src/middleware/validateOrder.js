const AppError = require('../utils/AppError');

const OBJECT_ID = /^[0-9a-fA-F]{24}$/;

const validateOrder = (req, res, next) => {
  const { table, items, specialInstructions } = req.body || {};
  const errors = [];

  if (!table || !OBJECT_ID.test(String(table))) {
    errors.push('A valid table is required');
  }

  if (!Array.isArray(items) || items.length === 0) {
    errors.push('Order must contain at least one item');
  } else {
    if (items.length > 50) errors.push('An order cannot contain more than 50 different items');

    items.forEach((item, index) => {
      const n = index + 1;
      if (!item || !OBJECT_ID.test(String(item.menuItem))) {
        errors.push(`Item ${n}: a valid menuItem id is required`);
      }
      const qty = Number(item && item.quantity);
      if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
        errors.push(`Item ${n}: quantity must be a whole number between 1 and 50`);
      }
      if (item && item.notes !== undefined && (typeof item.notes !== 'string' || item.notes.length > 200)) {
        errors.push(`Item ${n}: note must be text of at most 200 characters`);
      }
    });
  }

  if (
    specialInstructions !== undefined &&
    (typeof specialInstructions !== 'string' || specialInstructions.length > 300)
  ) {
    errors.push('Special instructions must be text of at most 300 characters');
  }

  if (errors.length > 0) {
    return next(new AppError('Validation failed', 400, errors));
  }
  next();
};

module.exports = validateOrder;