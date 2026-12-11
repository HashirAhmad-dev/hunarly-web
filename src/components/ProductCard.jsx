import { useEffect, useRef, useState } from 'react';
import Sk from './Sk.jsx';
import { Corners } from './Icons.jsx';

export default function ProductCard({ product: p, onAdd }) {
  const [added, setAdded] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const href = '#/product/' + p.id;

  const add = e => {
    e.preventDefault();
    onAdd && onAdd(p.id);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="pcard">
      <Sk as="a" href={href} aria-label={p.name} className="pcard-media">
        <img src={p.img} alt={p.alt} loading="lazy" />
        <Corners className="pcard-corner" />
      </Sk>
      <button type="button" onClick={add} aria-label={`Add ${p.name} to cart`} className={`pcard-add ${added ? 'is-added' : ''}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d={added ? 'M3 8.5l3 3 7-7' : 'M8 2v12M2 8h12'} stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span>{added ? 'Added' : 'Add'}</span>
      </button>
      <div className="pcard-body">
        <a href={href} className="pcard-name">{p.name}</a>
        <span className="pcard-maker">{p.makerName}</span>
        <div className="pcard-price">
          <strong>{p.priceLabel}</strong>
          <span>Sample price</span>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, onAdd, cols = 4, reveal = false }) {
  return (
    <div className={`pgrid pgrid--${cols}`}>
      {products.map(p => (reveal
        ? <div key={p.id} data-reveal="true"><ProductCard product={p} onAdd={onAdd} /></div>
        : <ProductCard key={p.id} product={p} onAdd={onAdd} />))}
    </div>
  );
}
