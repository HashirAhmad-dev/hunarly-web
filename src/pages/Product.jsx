import { useState } from 'react';
import HButton from '../components/HButton.jsx';
import Sk from '../components/Sk.jsx';
import { ProductGrid } from '../components/ProductCard.jsx';
import { Minus, Plus } from '../components/CartDrawer.jsx';
import { Arrow, Corners, Medallion } from '../components/Icons.jsx';
import { PRODUCTS, productById, makerById, catLabel, fmt, toCard } from '../data.js';

export default function Product({ id, onAdd, isCompact }) {
  const [qty, setQty] = useState(1);
  const p = productById(id);
  const m = makerById(p.maker);
  const related = PRODUCTS.filter(x => x.id !== p.id && x.maker === p.maker)
    .concat(PRODUCTS.filter(x => x.maker !== p.maker && x.cat !== p.cat)).slice(0, 4);

  return (
    <>
      <section aria-labelledby="pd-h" className="page-top page-top--detail">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <a href="#/shop">Shop</a><span aria-hidden="true">/</span>
            <a href={'#/shop?cat=' + p.cat}>{catLabel(p.cat)}</a><span aria-hidden="true">/</span>
            <span aria-current="page">{p.name}</span>
          </nav>
          <div className="split split--420" style={{ alignItems: 'start', gap: 'clamp(32px,5vw,72px)' }}>
            <div style={{ position: isCompact ? 'static' : 'sticky', top: 104 }}>
              <Sk className="pd-media">
                <img src={p.img} alt={p.alt} />
                <Corners size={40} inset={16} />
              </Sk>
            </div>
            <div className="stack-24">
              <h1 id="pd-h" className="h-page" style={{ fontSize: 'clamp(34px,4.2vw,58px)', lineHeight: 1.04, letterSpacing: '-.02em', fontStretch: '115%' }}>{p.name}</h1>
              <div className="price-row">
                <span className="pd-price">{fmt(p.price)}</span>
                <span className="tag">Sample price</span>
              </div>
              <p style={{ fontSize: 'clamp(17px,1.3vw,19px)', maxWidth: '52ch' }}>{p.desc}</p>
              <a href={'#/maker/' + m.id} className="maker-chip">
                <div className="arch-thumb" style={{ width: 64, height: 80 }}><img src={m.img} alt="" /></div>
                <div className="maker-chip-text">
                  <span className="muted" style={{ fontSize: 13 }}>Made by</span>
                  <span className="maker-chip-name">{m.name}</span>
                  <span className="muted" style={{ fontSize: 15 }}>{m.craft}, Lahore</span>
                </div>
                <Arrow stroke="var(--accent-ink)" />
              </a>
              <dl className="specs">
                <div><dt>Material</dt><dd>{p.material}</dd></div>
                <div><dt>Size</dt><dd>{p.size}</dd></div>
                <div><dt>Made in</dt><dd>Lahore, by hand</dd></div>
              </dl>
              <div className="buy-row">
                <div role="group" aria-label="Quantity" className="stepper">
                  <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="One less"><Minus s={14} /></button>
                  <output aria-live="polite">{qty}</output>
                  <button type="button" onClick={() => setQty(q => Math.min(20, q + 1))} aria-label="One more"><Plus s={14} /></button>
                </div>
                <HButton label="Add to cart" onClick={() => onAdd(p.id, qty)} shape="arch" arrow />
              </div>
              <p className="muted" style={{ fontSize: 15 }}>Delivery is calculated at checkout and free on larger orders.</p>
              <div className="check-box">
                <div className="check-box-inner">
                  <Medallion size={44} check />
                  <div className="stack-8">
                    <h2 className="h-card" style={{ fontSize: 22 }}>Checked before it ships</h2>
                    <p className="muted">Before this piece leaves Lahore, a Hunarly checker compares it with these photos and looks over the finish, the stitching or joints, and the size. The maker is paid after it passes.</p>
                    <a href="#/checking" className="link-dash" style={{ alignSelf: 'flex-start', padding: '6px 0' }}>How checking works</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="rel-h" className="section-related">
        <div className="container">
          <h2 id="rel-h" className="h-rule dash-top">More from {m.name} and others</h2>
          <ProductGrid products={related.map(toCard)} onAdd={onAdd} cols={4} />
        </div>
      </section>
    </>
  );
}
