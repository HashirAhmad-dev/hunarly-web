import { useState } from 'react';
import HButton from './HButton.jsx';
import { CATS } from '../data.js';
import { emailOk } from '../lib/forms.js';

export default function Footer({ isMobile }) {
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(true);
  const submit = e => {
    e.preventDefault();
    const good = emailOk(e.target.elements.email.value);
    setOk(good);
    setMsg(good ? "You're on the list. This is a mockup, so nothing was sent." : 'That email address looks incomplete.');
  };
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid dash-top">
          <div className="footer-news" style={{ gridColumn: `span ${isMobile ? 1 : 2}` }}>
            <h2 className="h-card" style={{ fontSize: 'clamp(26px,2.6vw,34px)' }}>Be first in the door.</h2>
            <p className="muted">One email when Hunarly opens in Lahore. Nothing else.</p>
            <form onSubmit={submit} noValidate className="stack-8">
              <label htmlFor="ft-email" className="label">Email address</label>
              <div className="inline-form">
                <input id="ft-email" name="email" type="email" autoComplete="email" aria-describedby="ft-email-m"
                  className={`input input--pill ${ok ? '' : 'is-invalid'}`} style={{ flex: '1 1 200px' }} />
                <HButton label="Join the list" type="submit" />
              </div>
              <span id="ft-email-m" role="status" className="field-msg" style={{ color: ok ? 'var(--muted)' : 'var(--err)' }}>{msg}</span>
            </form>
          </div>
          <nav aria-label="Shop" className="footer-nav">
            <h2>Shop</h2>
            {CATS.map(c => <a key={c.id} href={'#/shop?cat=' + c.id}>{c.label}</a>)}
          </nav>
          <nav aria-label="Hunarly" className="footer-nav">
            <h2>Hunarly</h2>
            <a href="#/checking">How checking works</a>
            <a href="#/bulk">Bulk orders</a>
            <a href="#/sell">Sell on Hunarly</a>
            <a href="#/checkout">Checkout</a>
          </nav>
        </div>
        <div aria-hidden="true" className="footer-wordmark">
          <span className="footer-wordmark-en">Hunarly</span>
          <span lang="ur" dir="rtl" className="footer-wordmark-ur">ہنرلی</span>
        </div>
        <div className="footer-legal">
          <span>Hunarly is not live yet. This site is a design mockup and all prices are samples.</span>
          <span>Handmade in Pakistan, checked in Lahore.</span>
        </div>
      </div>
    </footer>
  );
}
