
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { createOrder, getMenu, getTables } from '../../api/orderApi.js';
import useCart from '../../hooks/useCart.js';
import MenuPicker from '../../components/orders/MenuPicker.jsx';
import CartPanel from '../../components/CartPanel.jsx';
import { ORDER_PATHS } from '../../routes/orderPaths.js';

export default function PlaceOrder() {
  const navigate = useNavigate();
  const cart = useCart();

  const [menu, setMenu] = useState([]);
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [tableId, setTableId] = useState('');
  const [instructions, setInstructions] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const [menuData, tableData] = await Promise.all([
        getMenu(),
        getTables(),
      ]);

      setMenu(menuData);
      setTables(tableData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        const [menuData, tableData] = await Promise.all([
          getMenu(),
          getTables(),
        ]);

        if (!cancelled) {
          setMenu(menuData);
          setTables(tableData);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async () => {
    if (!tableId) return toast.error('Please select a table');
    if (cart.items.length === 0) {
      return toast.error('Add at least one item to the order');
    }

    setSubmitting(true);

    try {
      const order = await createOrder({
        table: tableId,
        items: cart.items.map((i) => ({
          menuItem: i.menuItem,
          quantity: i.quantity,
          notes: i.notes,
        })),
        specialInstructions: instructions,
      });

      toast.success(`Order placed! ${order.kotNumber} generated`);
      cart.clearCart();
      setInstructions('');
      navigate(ORDER_PATHS.kot(order._id));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="df-center">
        <div className="df-loader" />
        <p className="df-muted">Loading menu and tables...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="df-error-box">
        <h2>Could not load data</h2>
        <p>{error}</p>
        <button
          type="button"
          className="df-btn primary"
          onClick={loadData}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="df-page-head">
        <h1>Place New Order</h1>
        <p className="df-muted">
          Select a table, add dishes, and send the order to the kitchen.
        </p>
      </div>

      <div className="df-layout">
        <MenuPicker
          menu={menu}
          quantities={cart.quantities}
          onAdd={cart.addItem}
        />

        <CartPanel
          tables={tables}
          tableId={tableId}
          onTableChange={setTableId}
          cart={cart}
          instructions={instructions}
          onInstructionsChange={setInstructions}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
      </div>
    </>
  );
}
