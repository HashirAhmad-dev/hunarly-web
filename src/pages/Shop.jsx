import { useState } from 'react';
import HButton from '../components/HButton.jsx';
import { ProductGrid } from '../components/ProductCard.jsx';
import { CATS, MAKERS, PRODUCTS, PRICE_FILTERS, DEFAULT_FILTERS, toCard } from '../data.js';

const inPrice = (p, f) =>
  f === 'any' || (f === 'lt5' && p.price < 5000) || (f === '5to10' && p.price >= 5000 && p.price <= 10000) || (f === 'gt10' && p.price > 10000);

function Chip({ on, onClick, children }) {
  return <button type="button" onClick={onClick} aria-pressed={on} className={`chip ${on ? 'is-on' : ''}`}>{children}</button>;
}

function SortSelect({ value, onChange }) {
  return (
    <label className="sort">Sort
      <select value={value} onChange={e => onChange(e.target.value)} className="input input--select">
        <option value="featured">Featured</option>
        <option value="low">Price, low to high</option>
        <option value="high">Price, high to low</option>
        <option value="az">Name, A to Z</option>
      </select>
    </label>
  );
}

export default function Shop({ filters: F, setFilters, onAdd, isCompact }) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const setF = patch => setFilters({ ...F, ...patch });
  const clear = () => setFilters({ ...DEFAULT_FILTERS, sort: F.sort });

  let list = PRODUCTS.filter(p => (F.cat === 'all' || p.cat === F.cat) && (!F.makers.length || F.makers.includes(p.maker)) && inPrice(p, F.price));
  if (F.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (F.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
  if (F.sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  const activeCount = (F.cat !== 'all' ? 1 : 0) + F.makers.length + (F.price !== 'any' ? 1 : 0);
  const toggleMaker = id => setF({ makers: F.makers.includes(id) ? F.makers.filter(x => x !== id) : F.makers.concat(id) });

  return (
    <section aria-labelledby="shop-h" className="page-top">
      <div className="container">
        <div className="page-intro" style={{ maxWidth: 760, gap: 14, paddingBottom: 'clamp(28px,4vw,44px)' }}>
          <h1 id="shop-h" className="h-page" style={{ fontSize: 'clamp(44px,7vw,96px)' }}>Shop</h1>
          <p className="lead" style={{ maxWidth: '56ch' }}>Paintings, calligraphy, embroidery, wooden decor and crochet toys from verified makers. Prices shown are sample prices.</p>
        </div>
        <div className="shop-layout dash-top">
          <aside aria-label="Filters" className="shop-aside" style={{ maxWidth: isCompact ? '100%' : 260, position: isCompact ? 'static' : 'sticky' }}>
            {isCompact && (
              <div className="shop-aside-bar">
                <button type="button" onClick={() => setFiltersOpen(o => !o)} aria-expanded={filtersOpen} className="btn-outline">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 4h14M4 9h10M7 14h4" stroke="currentColor" strokeWidth="1.5" /></svg>
                  {activeCount ? `Filters (${activeCount})` : 'Filters'}
                </button>
                <SortSelect value={F.sort} onChange={sort => setF({ sort })} />
              </div>
            )}
            {(!isCompact || filtersOpen) && (
              <div className="stack-26">
                <fieldset className="filter-group">
                  <legend>Category</legend>
                  <div className="chips">
                    {[{ id: 'all', label: 'All' }, ...CATS].map(c => <Chip key={c.id} on={F.cat === c.id} onClick={() => setF({ cat: c.id })}>{c.label}</Chip>)}
                  </div>
                </fieldset>
                <fieldset className="filter-group" style={{ gap: 4 }}>
                  <legend>Maker</legend>
                  {MAKERS.map(m => (
                    <label key={m.id} className="check-row">
                      <input type="checkbox" checked={F.makers.includes(m.id)} onChange={() => toggleMaker(m.id)} />{m.name}
                    </label>
                  ))}
                </fieldset>
                <fieldset className="filter-group">
                  <legend>Price</legend>
                  <div className="chips">
                    {PRICE_FILTERS.map(c => <Chip key={c.id} on={F.price === c.id} onClick={() => setF({ price: c.id })}>{c.label}</Chip>)}
                  </div>
                </fieldset>
                <button type="button" onClick={clear} className="link-btn">Clear all filters</button>
              </div>
            )}
          </aside>
          <div className="shop-results">
            <div className="shop-results-bar">
              <p aria-live="polite" style={{ fontWeight: 600 }}>{list.length === 1 ? '1 piece' : `${list.length} pieces`}</p>
              {!isCompact && <SortSelect value={F.sort} onChange={sort => setF({ sort })} />}
            </div>
            {list.length > 0 ? (
              <ProductGrid products={list.map(toCard)} onAdd={onAdd} cols={3} />
            ) : (
              <div className="empty-state">
                <img src="/img/empty-basket.webp" alt="An empty woven basket with a blank tag" />
                <div className="stack-16" style={{ alignItems: 'flex-start' }}>
                  <h2 className="h-card" style={{ fontSize: 'clamp(26px,3vw,38px)' }}>Nothing matches those filters yet.</h2>
                  <p className="muted" style={{ maxWidth: '40ch' }}>Try another maker or a wider price range. New pieces are added as makers join before launch.</p>
                  <HButton label="Clear filters" onClick={clear} variant="ghost" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
