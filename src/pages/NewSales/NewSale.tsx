import { useEffect, useState } from "react";

import "./NewSale.scss";
import { products } from "../../data/products";
import { Card } from "../../components/ui/Card/Card";
import { TextField } from "../../components/ui/TextField/TextField";
import { Button } from "../../components/ui/Button/Button";
import { ProductCard } from "../../components/ui/ProductCard/ProductCard";
import { OrderTable } from "../../components/ui/OrderTable/OrderTable";
import { Receipt, type ReceiptProps } from "../../components/ui/Receipt/Receipt";

const categories = ['All', 'Wok classics', 'Sides', 'Drinks'];
const methods = ['Cash', 'UPI', 'Card'] as const;
const coupons: Record<string, number> = { SAVE10: 0.1 }; // demo only; validate on your server
// Edit your shop details here.
const store = { name: 'My Restaurant', address: 'Shop address', phone: '' };
const emptyCustomer = { name: '', mobile: '', address: '' };

export default function NewSale({ loading = false, registerOpen = true }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [customer, setCustomer] = useState(emptyCustomer);
  const [coupon, setCoupon] = useState('');
  const [method, setMethod] = useState<(typeof methods)[number]>('Cash');
  const [cash, setCash] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string }>();
  const [bill, setBill] = useState<ReceiptProps['bill']>();
  const [busy, setBusy] = useState(false);
  const [wide, setWide] = useState(() => matchMedia('(min-width: 1100px)').matches);

  useEffect(() => {
    const mq = matchMedia('(min-width: 1100px)');
    const update = () => setWide(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const lines = products.filter(p => cart[p.id]).map(product => ({ product, quantity: cart[product.id] }));
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((n, l) => n + l.quantity * l.product.price, 0);
  const code = coupon.trim().toUpperCase();
  const rate = coupons[code] ?? 0;
  const discount = Math.round(subtotal * rate);
  const total = subtotal - discount;
  const badMobile = customer.mobile !== '' && !/^\d{10}$/.test(customer.mobile);
  const visible = products.filter(p =>
    (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase()));

  const change = (id: string, by: number) => {
    setStatus(undefined);
    setBill(undefined);
    setCart(c => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + by) }));
  };
  const reset = (text?: string) => {
    setBill(undefined); setCart({}); setCustomer(emptyCustomer); setCoupon(''); setCash(''); setMethod('Cash');
    setStatus(text ? { type: 'success', text } : undefined);
  };
  const print = () => {
    if (badMobile) return setStatus({ type: 'error', text: 'Enter a 10-digit mobile number first.' });
    setBill(b => b ?? { number: String(Date.now()).slice(-8), date: new Date() }); // demo number; use your server's
    setBusy(true);
    setTimeout(() => { setBusy(false); window.print(); setStatus({ type: 'success', text: 'Bill sent to print.' }); }, 500);
  };
  const cashReturn = () => {
    const due = Number(cash) - total;
    setStatus(due >= 0
      ? { type: 'success', text: `Return ₹${due} to the customer.` }
      : { type: 'error', text: `₹${-due} still to collect.` });
  };
  const field = (key: keyof typeof emptyCustomer) => ({
    value: customer[key],
    disabled: !registerOpen,
    onChange: (e: { target: { value: string } }) => setCustomer({ ...customer, [key]: e.target.value }),
  });

  const customerCard = (
    <Card title="Customer details">
      <div className="sale__customer">
        <TextField label="Customer name" placeholder="Jerry" {...field('name')} />
        <TextField label="Customer mobile no." type="tel" inputMode="numeric" maxLength={10} placeholder="9876543210"
          error={badMobile ? 'Enter 10 digits' : undefined} {...field('mobile')} />
        <TextField label="Customer address" placeholder="Address" {...field('address')} />
      </div>
    </Card>
  );

  return (
    <main className="sale">
      <header className="sale__hero">
        <div><small>Point of sale</small><h1>New sale</h1><p>Browse the menu and build an order.</p></div>
        <span className="sale__register">Register<strong>01 · {registerOpen ? 'Open' : 'Closed'}</strong></span>
      </header>

      <div className="sale__main">
        <section>
          <div className="sale__toolbar">
            <h2>Menu <small>{visible.length} products</small></h2>
            <TextField label="Search product" hideLabel type="search" placeholder="Search product"
              value={query} onChange={e => setQuery(e.target.value)} />
          </div>
          <div className="sale__chips">
            {categories.map(c => <Button key={c} selected={c === category} onClick={() => setCategory(c)}>{c}</Button>)}
          </div>
          <div className="sale__grid">
            {loading
              ? products.map(p => <ProductCard key={p.id} loading />)
              : visible.map(p => <ProductCard key={p.id} product={p} quantity={cart[p.id]} disabled={!registerOpen} onAdd={() => change(p.id, 1)} />)}
          </div>
          {!loading && !visible.length && <p className="sale__none">No products match. Try another name or category.</p>}
        </section>
        {wide && customerCard}
      </div>

      <aside className="sale__side">
        <Card title="Current order" action={<span className="sale__badge">{count} items</span>}>
          <OrderTable lines={lines} disabled={busy} onRemove={id => change(id, -1)} />
        </Card>
        {!wide && customerCard}
        <Card title="Checkout">
          <div className="sale__stack">
            <div className="sale__pair">
              <TextField label="Apply coupon" placeholder="Enter code" value={coupon} onChange={e => setCoupon(e.target.value)}
                error={code && !rate ? 'Invalid code' : undefined} success={rate ? 'Applied' : undefined} />
              <TextField label="Discount" value={discount} readOnly />
            </div>
            {discount > 0 && (
              <dl className="sale__summary" aria-live="polite">
                <div><dt>Subtotal</dt><dd>₹{subtotal.toLocaleString('en-IN')}</dd></div>
                <div className="is-saving"><dt>Discount ({code}, {rate * 100}%)</dt><dd>−₹{discount.toLocaleString('en-IN')}</dd></div>
              </dl>
            )}
            <div className="sale__total"><div><small>Grand total</small><strong>₹{total.toLocaleString('en-IN')}</strong></div><span>To pay</span></div>
            <fieldset className="sale__methods" disabled={!count}>
              <legend>Payment method</legend>
              {methods.map(m => <Button key={m} selected={m === method} onClick={() => setMethod(m)}>{m}</Button>)}
            </fieldset>
            {method === 'Cash' && (
              <TextField label="Cash received" type="number" min={0} value={cash} disabled={!count} onChange={e => setCash(e.target.value)} />
            )}
            <Button variant="primary" fullWidth loading={busy} disabled={!count} onClick={print}>Print / Share Bill</Button>
            {status && <p role="status" className={`sale__status is-${status.type}`}>{status.text}</p>}
            <div className="sale__pair sale__actions">
              <Button disabled={!count || method !== 'Cash'} onClick={() => { setCash(String(total)); setStatus({ type: 'success', text: `₹${total} received.` }); }}>Cash In</Button>
              <Button disabled={!count || method !== 'Cash' || !cash} onClick={cashReturn}>Cash Return</Button>
              <Button onClick={() => reset('New bill started.')}>New Bill</Button>
              <Button variant="danger" disabled={!count} onClick={() => reset('Order cancelled.')}>Cancel</Button>
            </div>
          </div>
        </Card>
      </aside>
      <Receipt store={store} bill={bill} lines={lines} customer={customer} coupon={code} discount={discount}
        method={method} cashReceived={cash ? Number(cash) : undefined} />
    </main>
  );
}
