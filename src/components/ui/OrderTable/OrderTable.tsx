
import type { Product } from '../../../data/products';
import { Button } from '../Button/Button';
import './OrderTable.scss';

export interface OrderLine { product: Product; quantity: number }

export function OrderTable({ lines, onRemove, disabled }: { lines: OrderLine[]; onRemove: (id: string) => void; disabled?: boolean }) {
  if (!lines.length) return <p className="order__empty">No items yet. Tap + on a product to add it.</p>;
  return (
    <table className="order">
      <thead><tr><th>Item</th><th>Qty</th><th>Total</th><th /></tr></thead>
      <tbody>
        {lines.map(({ product: p, quantity }) => (
          <tr key={p.id}>
            <td><strong>{p.name}</strong><small>{p.price} each</small></td>
            <td>×{quantity}</td>
            <td><strong>₹{p.price * quantity}</strong></td>
            <td><Button variant="soft" disabled={disabled} aria-label={`Remove one ${p.name}`} onClick={() => onRemove(p.id)}>−</Button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
