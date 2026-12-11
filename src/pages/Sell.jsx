import { useState } from 'react';
import HButton from '../components/HButton.jsx';
import Sk from '../components/Sk.jsx';
import { SELL_PERKS } from '../data.js';
import { pkMobileOk, focusFirstError, fieldState } from '../lib/forms.js';
import { Field, SuccessCard, PerkList } from './Bulk.jsx';

export default function Sell() {
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);
  const [first, setFirst] = useState('');

  const submit = e => {
    e.preventDefault();
    const f = e.target.elements, x = {};
    const name = f.name.value.trim();
    if (name.length < 2) x.name = 'Please add your full name.';
    if (!pkMobileOk(f.phone.value)) x.phone = 'Enter a Pakistani mobile number, like 0300 1234567.';
    if (!f.city.value) x.city = 'Choose the city you work in.';
    if (!f.craft.value) x.craft = 'Choose what you make.';
    if (f.about.value.trim().length < 20) x.about = 'Tell us a little more, at least a sentence or two.';
    if (!f.own.checked) x.own = 'Please confirm the pieces are your own work.';
    setErr(x);
    setDone(!Object.keys(x).length);
    setFirst(name.split(' ')[0]);
    focusFirstError(e.target, x);
  };
  const fs = (n, extra = '') => { const s = fieldState(err, n); return { ...s, className: `input ${extra} ${s.className}` }; };

  return (
    <>
      <section aria-labelledby="sl-h" className="page-top page-top--detail">
        <div className="container split split--400" style={{ gap: 'clamp(36px,5vw,80px)' }}>
          <div className="stack-16" style={{ alignItems: 'flex-start' }}>
            <p lang="ur" dir="rtl" className="urdu-slogan urdu-slogan--page">ہنر ہے، تو بکے گا!</p>
            <h1 id="sl-h" className="h-page" style={{ fontSize: 'clamp(40px,5.6vw,80px)' }}>Sell on Hunarly</h1>
            <p className="lead lead--lg" style={{ maxWidth: '44ch' }}>We're signing up makers in Lahore first. You make the work, we pick it up, check it and deliver it, and you get paid after the check.</p>
          </div>
          <div className="framed">
            <Sk className="framed-media">
              <img src="/img/sell-listing.webp" alt="Ghulam Rasool photographs a carved tray on his phone to list it, in his woodworking workshop" />
            </Sk>
          </div>
        </div>
      </section>
      <section aria-labelledby="slf-h" className="section-form section--tint">
        <div className="container split split--380" style={{ alignItems: 'start', gap: 'clamp(40px,6vw,96px)' }}>
          <div className="stack-28">
            <h2 className="h-display" style={{ fontSize: 'clamp(30px,3.6vw,50px)', lineHeight: 1.06 }}>What you get</h2>
            <PerkList items={SELL_PERKS} />
          </div>
          <div className="form-card">
            {done ? (
              <SuccessCard title={first ? `Thank you, ${first}.` : 'Thank you.'}
                body="This is a mockup, so nothing was sent. In the real app, our team would call you to arrange a visit to your workshop before launch."
                action="Start a new application" onAction={() => { setDone(false); setErr({}); }} />
            ) : (
              <form onSubmit={submit} noValidate className="form-grid">
                <h2 id="slf-h" className="form-title">Apply to sell</h2>
                <Field id="sl-name" label="Full name" error={err.name}>
                  <input id="sl-name" name="name" autoComplete="name" aria-describedby="sl-name-e" {...fs('name')} />
                </Field>
                <Field id="sl-phone" label="Mobile number" hint="Like 0300 1234567" error={err.phone}>
                  <input id="sl-phone" name="phone" inputMode="tel" autoComplete="tel" aria-describedby="sl-phone-h sl-phone-e" {...fs('phone')} />
                </Field>
                <Field id="sl-city" label="City" error={err.city}>
                  <select id="sl-city" name="city" aria-describedby="sl-city-e" {...fs('city')} defaultValue="">
                    <option value="">Choose your city</option>
                    <option>Lahore</option>
                    <option>Somewhere else in Punjab</option>
                    <option>Elsewhere in Pakistan</option>
                  </select>
                </Field>
                <Field id="sl-craft" label="What do you make?" error={err.craft}>
                  <select id="sl-craft" name="craft" aria-describedby="sl-craft-e" {...fs('craft')} defaultValue="">
                    <option value="">Choose one</option>
                    <option>Paintings</option>
                    <option>Calligraphy</option>
                    <option>Embroidered textiles</option>
                    <option>Wooden decor</option>
                    <option>Crochet toys</option>
                    <option>Something else</option>
                  </select>
                </Field>
                <Field id="sl-about" label="Tell us about your work" hint="What you make, how long you've made it, and roughly how many pieces a month." error={err.about} full>
                  <textarea id="sl-about" name="about" rows="4" aria-describedby="sl-about-h sl-about-e" {...fs('about', 'input--area')} />
                </Field>
                <div className="field--full stack-6">
                  <label className="check-row check-row--top">
                    <input type="checkbox" name="own" aria-invalid={err.own ? 'true' : 'false'} aria-describedby="sl-own-e" />
                    I make these pieces myself or with my own team.
                  </label>
                  <span id="sl-own-e" className="field-msg">{err.own || ''}</span>
                </div>
                <div className="field--full" style={{ paddingTop: 6 }}><HButton label="Send application" type="submit" shape="arch" arrow full /></div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
