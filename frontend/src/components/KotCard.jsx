import OrderStatusBadge from './OrderStatusBadge.jsx';
import { NEXT_STATUS, formatDateTime } from '../utils/orderUtils.js';

export default function KotCard({ order, onAdvance, advancing = false }) {
  const next = NEXT_STATUS[order.status];

  return (
    <article className="kot-card">
      <header className="kot-head">
        <div>
          <div className="kot-number">{order.kotNumber}</div>
          <div className="kot-meta">
            {formatDateTime(order.createdAt)}
          </div>
        </div>

        <OrderStatusBadge status={order.status} />
      </header>

      <div className="kot-info">
        <div>
          <span>Table</span>
          <strong>{order.tableNumber}</strong>
        </div>

        <div>
          <span>Waiter</span>
          <strong>{order.waiterName}</strong>
        </div>
      </div>

      <ul className="kot-items">
        {order.items.map((item) => (
          <li key={item.menuItem} className="kot-item">
            <span className="kot-qty">{item.quantity}×</span>

            <div>
              <div className="kot-item-name">{item.name}</div>

              {item.notes && (
                <div className="kot-note">
                  Note: {item.notes}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>

      {order.specialInstructions && (
        <div className="kot-instructions">
          <strong>Special instructions</strong>
          <p>{order.specialInstructions}</p>
        </div>
      )}

      {onAdvance && next && (
        <button
          type="button"
          className="df-btn primary block no-print"
          onClick={() => onAdvance(order)}
          disabled={advancing}
        >
          {advancing ? 'Updating...' : `Mark as ${next}`}
        </button>
      )}
    </article>
  );
}
