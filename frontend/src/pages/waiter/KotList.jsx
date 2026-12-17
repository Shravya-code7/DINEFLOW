
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getOrders, updateOrderStatus } from '../../api/orderApi.js';
import KotCard from '../../components/KotCard.jsx';
import useOrderSocket from '../../hooks/useOrderSocket.js';
import { ORDER_PATHS } from '../../routes/orderPaths.js';
import { ORDER_STATUSES } from '../../utils/orderUtils.js';

export default function KotList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [advancingId, setAdvancingId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getOrders({ limit: 100 });
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchOrders = async () => {
      try {
        const data = await getOrders({ limit: 100 });
        if (!cancelled) setOrders(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, []);

  useOrderSocket({
    onNew: (order) => {
      setOrders((prev) =>
        prev.some((o) => o._id === order._id) ? prev : [order, ...prev]
      );
      toast.success(`New order ${order.kotNumber} - Table ${order.tableNumber}`);
    },
    onStatusChanged: (updated) => {
      setOrders((prev) =>
        prev.map((o) => (o._id === updated._id ? updated : o))
      );
    },
  });

  const handleAdvance = async (order) => {
    const nextIndex = ORDER_STATUSES.indexOf(order.status) + 1;

    setAdvancingId(order._id);

    try {
      const updated = await updateOrderStatus(
        order._id,
        ORDER_STATUSES[nextIndex]
      );

      setOrders((prev) =>
        prev.map((o) => (o._id === updated._id ? updated : o))
      );
    } catch (err) {
      toast.error(err.message);
    } finally {
      setAdvancingId('');
    }
  };

  const visible =
    filter === 'All'
      ? orders
      : orders.filter((o) => o.status === filter);

  return (
    <>
      <div className="df-page-head">
        <h1>All Kitchen Order Tickets</h1>
        <p className="df-muted">
          Updates live when new orders arrive or statuses change.
        </p>
      </div>

      <div className="df-tabs">
        {['All', ...ORDER_STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            className={`df-chip ${filter === s ? 'active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s}
            {s !== 'All' && (
              <span className="df-chip-count">
                {orders.filter((o) => o.status === s).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="df-center">
          <div className="df-loader" />
        </div>
      ) : error ? (
        <div className="df-error-box">
          <h2>Could not load orders</h2>
          <p>{error}</p>
          <button
            type="button"
            className="df-btn primary"
            onClick={load}
          >
            Try again
          </button>
        </div>
      ) : visible.length === 0 ? (
        <div className="df-empty">
          No orders here yet.{' '}
          <Link to={ORDER_PATHS.place}>Place a new order</Link>
        </div>
      ) : (
        <div className="df-kot-grid">
          {visible.map((order) => (
            <div key={order._id} className="df-kot-wrap">
              <KotCard
                order={order}
                onAdvance={handleAdvance}
                advancing={advancingId === order._id}
              />
              <Link
                className="df-link"
                to={ORDER_PATHS.kot(order._id)}
              >
                Open / print →
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
