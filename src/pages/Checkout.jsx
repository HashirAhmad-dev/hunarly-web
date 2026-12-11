import { useState } from 'react';
import HButton from '../components/HButton.jsx';
import { emailOk } from '../lib/forms.js';

export default function Checkout({ items, subtotal }) {
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);
  const submit = e => {
    e.preventDefault();
    const ok = emailOk(e.target.elements.email.value);
    setErr(ok ? '' : 'That email address looks incomplete.');
    setDone(ok);
  };
  return (
    <section aria-labelledby="co-h" className="page-top">
      <div className="container container--narrow split split--380" style={{ alignItems: 'start', gap: 'clamp(36px,5vw,72px)' }}>
        <div className="stack-20" style={{ alignItems: 'flex-start' }}>
          <span className="badge badge--tang">Not live yet</span>
          <h1 id="co-h" className="h-page" style={{ fontSize: 'clamp(38px,5vw,72px)', lineHeight: 1.02, fontStretch: '118%' }}>Checkout opens at launch.</h1>
          <p className="lead" style={{ maxWidth: '46ch' }}>Hunarly isn't live yet, so this page can't take payment or place an order. Your cart stays saved on this device until we open.</p>
          {done ? (
            <p role="status" className="notice">You're on the list. This is a mockup, so nothing was sent.</p>
          ) : (
            <form onSubmit={submit} noValidate className="stack-8" style={{ width: '100%', paddingTop: 8 }}>
              <label htmlFor="co-email" className="label">Email me when checkout opens</label>
              <div className="inline-form">
                <input id="co-email" name="email" type="email" autoComplete="email" aria-invalid={err ? 'true' : 'false'} aria-describedby="co-email-e"
                  className={`input input--pill ${err ? 'is-invalid' : ''}`} style={{ flex: '1 1 220px' }} />
                <HButton label="Notify me" type="submit" />
              </div>
              <span id="co-email-e" className="field-msg">{err}</span>
            </form>
          )}
        </div>
        <div className="form-card" style={{ padding: 'clamp(22px,3vw,36px)', boxShadow: 'inset 0 0 0 1px var(--line)' }}>
          <h2 className="h-card" style={{ fontSize: 24, marginBottom: 18 }}>Your order</h2>
          {items.length ? (
            <>
              <ul className="order-list">
                {items.map(it => (
                  <li key={it.id}>
                    <img src={it.img} alt="" />
                    <div className="drawer-item"><span style={{ fontWeight: 700, lineHeight: 1.3 }}>{it.name}</span><span className="muted small">Qty {it.qty}</span></div>
                    <strong className="nowrap">{it.lineTotal}</strong>
                  </li>
                ))}
              </ul>
              <div className="subtotal dash-top" style={{ marginTop: 22, paddingTop: 18 }}><span>Subtotal</span><span>{subtotal}</span></div>
              <p className="muted small" style={{ marginTop: 8 }}>Sample prices. Delivery is calculated at checkout and free on larger orders.</p>
            </>
          ) : (
            <>
              <p className="muted" style={{ marginBottom: 18 }}>Your cart is empty. Add a few pieces and they'll be waiting here at launch.</p>
              <HButton label="Go to the shop" href="#/shop" variant="ghost" arrow />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
