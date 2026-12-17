
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrder } from '../../api/orderApi.js';
import KotCard from '../../components/KotCard.jsx';
import useOrderSocket from '../../hooks/useOrderSocket.js';
import { ORDER_PATHS } from '../../routes/orderPaths.js';
import { formatCurrency } from '../../utils/orderUtils.js';

export default function KotView() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const fetchOrder = async () => {
      try {
        const data = await getOrder(id);

        if (!cancelled) {
          setOrder(data);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchOrder();

    return () => {
      cancelled = true;
    };
  }, [id]);

  useOrderSocket({
    onStatusChanged: (updated) => {
      setOrder((current) =>
        current && current._id === updated._id ? updated : current
      );
    },
  });

  if (loading) {
    return (
      <div className="df-center">
        <div className="df-loader" />
        <p className="df-muted">Loading KOT...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="df-error-box">
        <h2>Could not load KOT</h2>
        <p>{error || 'Order not found'}</p>
        <Link className="df-btn primary" to={ORDER_PATHS.place}>
          Back to New Order
        </Link>
      </div>
    );
  }

  return (
    <div className="df-kot-page">
      <div className="df-page-head no-print">
        <h1>Kitchen Order Ticket</h1>
        <p className="df-muted">
          The order was sent to the kitchen. Order value:{' '}
          <strong>{formatCurrency(order.totalAmount)}</strong>
        </p>
      </div>

      <div className="kot-print-area">
        <KotCard order={order} />
      </div>

      <div className="df-actions no-print">
        <button
          type="button"
          className="df-btn primary"
          onClick={() => window.print()}
        >
          🖨 Print KOT
        </button>

        <Link className="df-btn ghost" to={ORDER_PATHS.place}>
          New Order
        </Link>

        <Link className="df-btn ghost" to={ORDER_PATHS.list}>
          All KOTs
        </Link>
      </div>
    </div>
  );
}
