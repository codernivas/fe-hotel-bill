import { createPortal } from 'react-dom';
import './Receipt.scss';
import type { OrderLine } from '../OrderTable/OrderTable';

export interface ReceiptProps {
  store: { name: string; address?: string; phone?: string };
  bill?: { number: string; date: Date };
  lines: OrderLine[];
  customer?: { name: string; mobile: string; address: string };
  coupon?: string;
  discount?: number;
  method: string;
  cashReceived?: number;
}

const money = (n: number) => `₹${n.toLocaleString('en-IN')}`;

function Row({ label, value, className }: { label: string; value: string; className?: string }) {
  return <div className={`receipt__row ${className ?? ''}`}><span>{label}</span><span>{value}</span></div>;
}

export function Receipt({ store, bill, lines, customer, coupon, discount = 0, method, cashReceived }: ReceiptProps) {
  if (!lines.length) return null;
  const subtotal = lines.reduce((n, l) => n + l.quantity * l.product.price, 0);
  const total = subtotal - discount;
  const who = [customer?.name, customer?.mobile, customer?.address].filter(v => v?.trim());

  // Rendered directly in <body>, so no app header or layout can overlap it.
  return createPortal(
    <div className="receipt">
      <header>
        <h1>{store.name}</h1>
        {store.address && <p>{store.address}</p>}
        {store.phone && <p>Ph: {store.phone}</p>}
      </header>
      {bill && (
        <section>
          <Row label="Bill no." value={bill.number} />
          <Row label="Date" value={bill.date.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })} />
        </section>
      )}
      {who.length > 0 && <section><p>Customer: {who.join(', ')}</p></section>}
      <table>
        <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          {lines.map(({ product, quantity }) => (
            <tr key={product.id}>
              <td>{product.name}</td><td>{quantity}</td><td>{product.price}</td><td>{product.price * quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <section>
        {discount > 0 && <>
          <Row label="Subtotal" value={money(subtotal)} />
          <Row label={`Discount (${coupon})`} value={`−${money(discount)}`} />
        </>}
        <Row className="receipt__total" label="Total" value={money(total)} />
        <Row label="Paid by" value={method} />
        {method === 'Cash' && cashReceived !== undefined && cashReceived >= total && <>
          <Row label="Cash received" value={money(cashReceived)} />
          <Row label="Change" value={money(cashReceived - total)} />
        </>}
      </section>
      {discount > 0 && <p className="receipt__center">You saved {money(discount)}</p>}
      <p className="receipt__center">Thank you, visit again!</p>
    </div>,
    document.body
  );
}
