import { useCallback, useMemo, useState } from 'react';
import { MAX_QTY } from '../utils/orderUtils.js';

export default function useCart() {
  const [items, setItems] = useState([]);

  const addItem = useCallback((menuItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.menuItem === menuItem._id);
      if (existing) {
        return prev.map((i) =>
          i.menuItem === menuItem._id ? { ...i, quantity: Math.min(i.quantity + 1, MAX_QTY) } : i
        );
      }
      return [
        ...prev,
        { menuItem: menuItem._id, name: menuItem.name, price: menuItem.price, quantity: 1, notes: '' },
      ];
    });
  }, []);

  const increase = useCallback((id) => {
    setItems((prev) =>
      prev.map((i) => (i.menuItem === id ? { ...i, quantity: Math.min(i.quantity + 1, MAX_QTY) } : i))
    );
  }, []);

  const decrease = useCallback((id) => {
    setItems((prev) =>
      prev
        .map((i) => (i.menuItem === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.menuItem !== id));
  }, []);

  const setNote = useCallback((id, notes) => {
    setItems((prev) => prev.map((i) => (i.menuItem === id ? { ...i, notes } : i)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const quantities = useMemo(() => {
    const map = {};
    items.forEach((i) => {
      map[i.menuItem] = i.quantity;
    });
    return map;
  }, [items]);

  const totalItems = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);

  return { items, quantities, totalItems, subtotal, addItem, increase, decrease, removeItem, setNote, clearCart };
}