export const MAX_QTY = 50;
export const ORDER_STATUSES = [
  'Pending',
  'Preparing',
  'Ready',
  'Served',
];

export const NEXT_STATUS = {
  Pending: 'Preparing',
  Preparing: 'Ready',
  Ready: 'Served',
  Served: null,
};

export const CATEGORY_EMOJI = {
  Starters: '🥗',
  'Main Course': '🍛',
  Biryani: '🍚',
  Desserts: '🍰',
  Beverages: '🥤',
};

export const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toFixed(2)}`;

export const formatDateTime = (date) => {
  if (!date) return 'Date unavailable';

  return new Date(date).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};
