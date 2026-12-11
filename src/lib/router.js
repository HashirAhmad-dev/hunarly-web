import { PRODUCTS, MAKERS, CATS, DEFAULT_FILTERS } from '../data.js';

const SIMPLE = ['shop', 'checking', 'bulk', 'sell', 'checkout'];

// Hash routing keeps the site fully static: Vercel only ever serves index.html.
export function parseHash(hash) {
  const h = (hash || '').replace(/^#/, '');
  if (!h || h === '/' || h === 'main') return { name: 'home' };
  const [path, qs] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  const q = {};
  new URLSearchParams(qs || '').forEach((v, k) => { q[k] = v; });
  if (parts[0] === 'product') return PRODUCTS.some(p => p.id === parts[1]) ? { name: 'product', id: parts[1] } : { name: '404' };
  if (parts[0] === 'maker') return MAKERS.some(m => m.id === parts[1]) ? { name: 'maker', id: parts[1] } : { name: '404' };
  if (parts.length === 1 && SIMPLE.includes(parts[0])) return { name: parts[0], q };
  return { name: '404' };
}

// /#/shop?cat=wood or ?maker=hamza preselects filters.
export function filtersFromRoute(r) {
  if (r.name !== 'shop' || !r.q) return null;
  if (!r.q.cat && !r.q.maker) return null;
  return {
    ...DEFAULT_FILTERS,
    cat: CATS.some(c => c.id === r.q.cat) ? r.q.cat : 'all',
    makers: MAKERS.some(m => m.id === r.q.maker) ? [r.q.maker] : []
  };
}

export const routeKey = r => r.name + (r.id ? '/' + r.id : '');
