import { useMemo, useState } from 'react';
import { CATEGORY_EMOJI, formatCurrency } from '../../utils/orderUtils.js';

function MenuCard({ item, quantity, onAdd }) {
  const [imageFailed, setImageFailed] = useState(false);
  const unavailable = item.available === false;
  const showImage = item.image && !imageFailed;

  return (
    <article className={`df-menu-card ${unavailable ? 'is-unavailable' : ''}`}>
      <div className="df-menu-visual">
        {showImage ? (
          <img src={item.image} alt={item.name} onError={() => setImageFailed(true)} loading="lazy" />
        ) : (
          <span className="df-menu-emoji">{CATEGORY_EMOJI[item.category] || '🍽️'}</span>
        )}
        {quantity > 0 && <span className="df-qty-badge">{quantity}</span>}
      </div>
      <div className="df-menu-body">
        <h3 className="df-menu-name">{item.name}</h3>
        <p className="df-menu-desc">{item.description}</p>
        <div className="df-menu-footer">
          <span className="df-price">{formatCurrency(item.price)}</span>
          <button
            type="button"
            className="df-btn primary small"
            onClick={() => onAdd(item)}
            disabled={unavailable}
          >
            {unavailable ? 'Unavailable' : '+ Add'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function MenuPicker({ menu, quantities, onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => ['All', ...new Set(menu.map((m) => m.category))], [menu]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return menu.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        (item.description || '').toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [menu, search, category]);

  return (
    <section className="df-panel">
      <div className="df-panel-head">
        <h2>Menu</h2>
        <input
          type="search"
          className="df-input df-search"
          placeholder="Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="df-chips">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`df-chip ${category === c ? 'active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="df-empty">No dishes match your search.</div>
      ) : (
        <div className="df-menu-grid">
          {filtered.map((item) => (
            <MenuCard key={item._id} item={item} quantity={quantities[item._id] || 0} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}