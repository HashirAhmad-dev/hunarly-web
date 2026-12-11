import Sk from '../components/Sk.jsx';
import { ProductGrid } from '../components/ProductCard.jsx';
import { Arrow, ArchOutlines } from '../components/Icons.jsx';
import { MAKERS, PRODUCTS, makerById, catLabel, toCard } from '../data.js';

export default function Maker({ id, onAdd }) {
  const m = makerById(id);
  const products = PRODUCTS.filter(p => p.maker === m.id);
  const cats = [...new Set(products.map(p => p.cat))];
  return (
    <>
      <section aria-labelledby="mk-h" className="page-top page-top--detail">
        <div className="container split split--380" style={{ gap: 'clamp(36px,6vw,96px)' }}>
          <div className="arch-frame maker-portrait" style={{ padding: 14 }}>
            <ArchOutlines gap={6} />
            <Sk className="arch-clip"><img src={m.img} alt={m.alt} /></Sk>
          </div>
          <div className="stack-20" style={{ alignItems: 'flex-start' }}>
            <span className="badge badge--lime" style={{ padding: '8px 16px 8px 10px' }}>
              <svg width="22" height="22" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 2l18 18-18 18L2 20z" stroke="currentColor" strokeWidth="2.5" /><path d="M15.5 20.3l3 3 6-6.6" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" strokeWidth="2.5" /></svg>
              Verified maker
            </span>
            <h1 id="mk-h" className="h-page" style={{ fontSize: 'clamp(44px,6.4vw,92px)' }}>{m.name}</h1>
            <p style={{ fontSize: 'clamp(18px,1.5vw,21px)', fontWeight: 600 }}>{m.craft}, Lahore</p>
            <p className="lead" style={{ maxWidth: '46ch' }}>{m.bio}</p>
            <div className="chips">
              {cats.map(c => <a key={c} href={'#/shop?cat=' + c} className="chip chip--link">{catLabel(c)}</a>)}
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="mkp-h" style={{ paddingBottom: 'clamp(70px,8vw,110px)' }}>
        <div className="container">
          <h2 id="mkp-h" className="h-rule dash-top">{m.name}'s pieces</h2>
          <ProductGrid products={products.map(toCard)} onAdd={onAdd} cols={4} />
        </div>
      </section>
      <section aria-labelledby="mko-h" className="section-other-makers">
        <div className="container">
          <h2 id="mko-h" className="h-display" style={{ fontSize: 'clamp(26px,3vw,40px)', lineHeight: 1.08, marginBottom: 28 }}>Other makers</h2>
          <div className="other-makers">
            {MAKERS.filter(x => x.id !== m.id).map(o => (
              <a key={o.id} href={'#/maker/' + o.id} className="maker-chip maker-chip--lift">
                <div className="arch-thumb" style={{ width: 72, height: 90 }}><img src={o.img} alt="" loading="lazy" /></div>
                <div className="maker-chip-text">
                  <span className="maker-chip-name">{o.name}</span>
                  <span className="muted" style={{ fontSize: 15 }}>{o.craft}</span>
                </div>
                <Arrow stroke="var(--accent-ink)" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
