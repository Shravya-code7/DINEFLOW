export default function OrderStatusBadge({ status }) {
  return <span className={`df-badge status-${status}`}>{status}</span>;
}