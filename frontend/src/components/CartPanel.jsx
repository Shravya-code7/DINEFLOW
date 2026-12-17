
import { formatCurrency } from '../utils/orderUtils.js';

export default function CartPanel({
  tables,
  tableId,
  onTableChange,
  cart,
  instructions,
  onInstructionsChange,
  onSubmit,
  submitting,
}) {
  return (
    <aside className="df-panel df-cart">
      <h2>Current Order</h2>

      <div className="df-field">
        <label className="df-label" htmlFor="table-select">
          Table
        </label>

        <select
          id="table-select"
          className="df-input"
          value={tableId}
          onChange={(e) => onTableChange(e.target.value)}
        >
          <option value="">Select a table...</option>

          {tables.map((table) => (
            <option key={table._id} value={table._id}>
              Table {table.number} ({table.capacity} seats)
              {table.status ? ` - ${table.status}` : ''}
            </option>
          ))}
        </select>
      </div>

      {cart.items.length === 0 ? (
        <div className="df-empty">
          Your cart is empty. Add dishes from the menu.
        </div>
      ) : (
        <ul className="df-cart-list">
          {cart.items.map((item) => (
            <li key={item.menuItem} className="df-cart-item">
              <div className="df-cart-item-top">
                <div>
                  <strong>{item.name}</strong>
                  <div className="df-muted">
                    {formatCurrency(item.price)} each
                  </div>
                </div>

                <button
                  type="button"
                  className="df-icon-btn"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => cart.removeItem(item.menuItem)}
                >
                  ✕
                </button>
              </div>

              <div className="df-cart-item-row">
                <div className="df-qty-controls">
                  <button
                    type="button"
                    onClick={() => cart.decrease(item.menuItem)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() => cart.increase(item.menuItem)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <strong>
                  {formatCurrency(item.price * item.quantity)}
                </strong>
              </div>

              <input
                type="text"
                className="df-input df-note-input"
                placeholder="Item note (e.g. less spicy)"
                maxLength={200}
                value={item.notes}
                onChange={(e) =>
                  cart.setNote(item.menuItem, e.target.value)
                }
              />
            </li>
          ))}
        </ul>
      )}

      <div className="df-field">
        <label className="df-label" htmlFor="instructions">
          Special instructions
        </label>

        <textarea
          id="instructions"
          className="df-input df-textarea"
          rows={3}
          maxLength={300}
          placeholder="Allergies, serving order, etc."
          value={instructions}
          onChange={(e) => onInstructionsChange(e.target.value)}
        />

        <div className="df-muted df-counter">
          {instructions.length}/300
        </div>
      </div>

      <div className="df-total-row">
        <span>{cart.totalItems} item(s)</span>
        <strong>{formatCurrency(cart.subtotal)}</strong>
      </div>

      <button
        type="button"
        className="df-btn primary block"
        onClick={onSubmit}
        disabled={submitting}
      >
        {submitting
          ? 'Placing order...'
          : 'Place Order & Generate KOT'}
      </button>

      {cart.items.length > 0 && (
        <button
          type="button"
          className="df-btn ghost block"
          onClick={cart.clearCart}
          disabled={submitting}
        >
          Clear cart
        </button>
      )}
    </aside>
  );
}
