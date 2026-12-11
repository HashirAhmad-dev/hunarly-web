import { useState } from 'react';
import HButton from '../components/HButton.jsx';
import Sk from '../components/Sk.jsx';
import { Medallion } from '../components/Icons.jsx';
import { BULK_STEPS } from '../data.js';
import { emailOk, focusFirstError, fieldState } from '../lib/forms.js';

export function Field({ id, label, optional, hint, error, full, children }) {
  return (
    <div className={`field ${full ? 'field--full' : ''}`}>
      <label htmlFor={id} className="label">{label}{optional && <span className="optional"> (optional)</span>}</label>
      {children}
      {hint && <span id={id + '-h'} className="field-hint">{hint}</span>}
      <span id={id + '-e'} className="field-msg">{error || ''}</span>
    </div>
  );
}

export function SuccessCard({ title, body, action, onAction }) {
  return (
    <div role="status" className="stack-16" style={{ alignItems: 'flex-start', padding: '12px 0' }}>
      <Medallion size={56} check />
      <h2 className="h-card" style={{ fontSize: 'clamp(26px,2.6vw,34px)', lineHeight: 1.1 }}>{title}</h2>
      <p className="muted" style={{ maxWidth: '42ch' }}>{body}</p>
      <HButton label={action} onClick={onAction} variant="ghost" />
    </div>
  );
}

export function PerkList({ items }) {
  return (
    <ul className="perks">
      {items.map(s => (
        <li key={s.title}>
          <Medallion size={40} />
          <div className="stack-4"><h3 className="h-card" style={{ fontSize: 20, lineHeight: 1.25 }}>{s.title}</h3><p className="muted">{s.body}</p></div>
        </li>
      ))}
    </ul>
  );
}

export default function Bulk() {
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);

  const submit = e => {
    e.preventDefault();
    const f = e.target.elements, x = {};
    if (f.name.value.trim().length < 2) x.name = 'Please add your name.';
    const c = f.contact.value.trim();
    if (!emailOk(c) && c.replace(/\D/g, '').length < 10) x.contact = 'Add an email address or a phone number with at least 10 digits.';
    if (!f.cat.value) x.cat = 'Choose what you need.';
    if (!f.qty.value) x.qty = 'Choose roughly how many pieces.';
    setErr(x);
    setDone(!Object.keys(x).length);
    focusFirstError(e.target, x);
  };
  const fs = n => { const s = fieldState(err, n); return { ...s, className: 'input ' + s.className }; };

  return (
    <>
      <section aria-labelledby="bk-h" className="page-top page-top--intro">
        <div className="container page-intro">
          <h1 id="bk-h" className="h-page">Bulk orders</h1>
          <p className="lead lead--lg" style={{ maxWidth: '56ch' }}>Cushions for a wedding, frames for an office, gifts for a team. Tell us what you need and we'll plan it with the makers.</p>
        </div>
      </section>
      <div className="container">
        <Sk className="wide-media">
          <img src="/img/bulk-event.webp" alt="A courtyard set for an event, with rows of floor seating and embroidered cushions under marigold garlands" />
        </Sk>
      </div>
      <section aria-labelledby="bkf-h" className="section-form">
        <div className="container split split--380" style={{ alignItems: 'start', gap: 'clamp(40px,6vw,96px)' }}>
          <div className="stack-28">
            <h2 id="bkf-h" className="h-display" style={{ fontSize: 'clamp(30px,3.6vw,50px)', lineHeight: 1.06 }}>How a bulk order works</h2>
            <PerkList items={BULK_STEPS} />
          </div>
          <div className="form-card">
            {done ? (
              <SuccessCard title="Request received."
                body="This is a mockup, so nothing was sent. In the real app, our team would get back to you within two working days."
                action="Send another request" onAction={() => { setDone(false); setErr({}); }} />
            ) : (
              <form onSubmit={submit} noValidate className="form-grid">
                <h2 className="form-title">Request a quote</h2>
                <Field id="bk-name" label="Your name" error={err.name}>
                  <input id="bk-name" name="name" autoComplete="name" aria-describedby="bk-name-e" {...fs('name')} />
                </Field>
                <Field id="bk-org" label="Organisation" optional>
                  <input id="bk-org" name="org" autoComplete="organization" className="input" />
                </Field>
                <Field id="bk-contact" label="Email or phone" hint="We'll reply within two working days." error={err.contact} full>
                  <input id="bk-contact" name="contact" autoComplete="email" aria-describedby="bk-contact-h bk-contact-e" {...fs('contact')} />
                </Field>
                <Field id="bk-cat" label="What do you need?" error={err.cat}>
                  <select id="bk-cat" name="cat" aria-describedby="bk-cat-e" {...fs('cat')} defaultValue="">
                    <option value="">Choose one</option>
                    <option>Embroidered cushions or textiles</option>
                    <option>Paintings or calligraphy</option>
                    <option>Wooden decor</option>
                    <option>Crochet toys</option>
                    <option>A mix</option>
                  </select>
                </Field>
                <Field id="bk-qty" label="How many pieces?" error={err.qty}>
                  <select id="bk-qty" name="qty" aria-describedby="bk-qty-e" {...fs('qty')} defaultValue="">
                    <option value="">Choose a range</option>
                    <option>10 to 24</option>
                    <option>25 to 49</option>
                    <option>50 to 99</option>
                    <option>100 or more</option>
                  </select>
                </Field>
                <Field id="bk-date" label="Needed by" optional>
                  <input id="bk-date" name="date" type="date" className="input" />
                </Field>
                <Field id="bk-notes" label="Anything else?" optional full>
                  <textarea id="bk-notes" name="notes" rows="4" className="input input--area" />
                </Field>
                <div className="field--full" style={{ paddingTop: 6 }}><HButton label="Send request" type="submit" arrow full /></div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
