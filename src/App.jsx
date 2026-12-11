import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Header, { MobileMenu } from './components/Header.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Footer from './components/Footer.jsx';
import Loader, { Curtain } from './components/Loader.jsx';
import { ArchClipDef } from './components/Icons.jsx';

import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Maker from './pages/Maker.jsx';
import Checking from './pages/Checking.jsx';
import Bulk from './pages/Bulk.jsx';
import Sell from './pages/Sell.jsx';
import Checkout from './pages/Checkout.jsx';
import NotFound from './pages/NotFound.jsx';

import useViewport from './hooks/useViewport.js';
import { parseHash, filtersFromRoute, routeKey } from './lib/router.js';
import { reducedMotion, smooth, scrollToTop, setupReveals, clamp, EASE_OUT } from './lib/motion.js';
import { DEFAULT_FILTERS, fmt, productById, makerById } from './data.js';

function readStorage(key, fallback) {
  try { const v = localStorage.getItem(key); return v == null ? fallback : v; } catch (e) { return fallback; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
}

export default function App() {
  const vp = useViewport();
  const initialRoute = useRef(parseHash(location.hash)).current;

  const [route, setRoute] = useState(initialRoute);
  const [navId, setNavId] = useState(0); // bumps on every navigation, even shop -> shop?cat=...
  const [filters, setFilters] = useState(() => filtersFromRoute(initialRoute) || { ...DEFAULT_FILTERS });
  const [cart, setCart] = useState(() => { try { return JSON.parse(readStorage('hunarly-cart', '{}')) || {}; } catch (e) { return {}; } });
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ msg: '', on: false });
  const [loader, setLoader] = useState(() => !readStorage('hunarly-seen', '') && !reducedMotion && initialRoute.name === 'home');

  const progRef = useRef(null), curtainRef = useRef(null), curtainLineRef = useRef(null), heroLineRef = useRef(null);
  const nav = useRef({ busy: false, pending: null });
  const toastT = useRef(0);

  // ---------- theme ----------
  const applyTheme = useCallback((t, persist) => {
    document.documentElement.dataset.theme = t;
    if (persist) writeStorage('hunarly-theme', t);
    setTheme(t);
  }, []);
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = e => { if (!readStorage('hunarly-theme', null)) applyTheme(e.matches ? 'dark' : 'light', false); };
    mq.addEventListener && mq.addEventListener('change', onChange);
    return () => mq.removeEventListener && mq.removeEventListener('change', onChange);
  }, [applyTheme]);

  // ---------- routing with a curtain wipe between pages ----------
  const applyRoute = useCallback(r => {
    const f = filtersFromRoute(r);
    if (f) setFilters(f);
    setRoute(r);
    setNavId(n => n + 1);
    setMenuOpen(false);
    setDrawerOpen(false);
  }, []);

  const go = useCallback(r => {
    const c = curtainRef.current;
    if (reducedMotion || !c || !c.animate) { applyRoute(r); return; }
    if (nav.current.busy) { nav.current.pending = r; return; }
    nav.current.busy = true;
    c.style.visibility = 'visible';
    const line = curtainLineRef.current;
    line && line.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 520, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
    const a = c.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], { duration: 420, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' });
    a.onfinish = () => {
      applyRoute(r);
      setTimeout(() => {
        const b = c.animate([{ transform: 'translateY(0%)' }, { transform: 'translateY(-100%)' }], { duration: 560, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' });
        b.onfinish = () => {
          c.style.visibility = 'hidden';
          nav.current.busy = false;
          const p = nav.current.pending;
          if (p) { nav.current.pending = null; go(p); }
        };
      }, 160);
    };
  }, [applyRoute]);

  useEffect(() => {
    const onHash = () => go(parseHash(location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [go]);

  // New page: jump to top, then arm scroll reveals once it has painted.
  useLayoutEffect(() => { if (navId) scrollToTop(); }, [navId]);
  useEffect(() => {
    let cleanup = () => {};
    const raf = requestAnimationFrame(() => { cleanup = setupReveals(); ScrollTrigger.refresh(); });
    return () => { cancelAnimationFrame(raf); cleanup(); };
  }, [navId]);

  // ---------- smooth scrolling + scroll progress ----------
  useEffect(() => {
    let raf = 0;
    if (!reducedMotion) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      smooth.lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    let tick = 0;
    const onScroll = () => {
      if (tick) return;
      tick = requestAnimationFrame(() => {
        tick = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (progRef.current) progRef.current.style.transform = `scaleX(${clamp(window.scrollY / max).toFixed(4)})`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = e => { if (e.key === 'Escape') { setDrawerOpen(false); setMenuOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      smooth.lenis && smooth.lenis.destroy();
      smooth.lenis = null;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Lock page scroll behind the drawer / mobile menu.
  useEffect(() => {
    const lock = drawerOpen || menuOpen;
    if (smooth.lenis) lock ? smooth.lenis.stop() : smooth.lenis.start();
    document.documentElement.style.overflow = lock ? 'hidden' : '';
  }, [drawerOpen, menuOpen]);

  // Menu only exists below 980px.
  useEffect(() => { if (!vp.isNarrow) setMenuOpen(false); }, [vp.isNarrow]);

  // ---------- hero entrance ----------
  const heroIntro = useCallback(() => {
    if (reducedMotion || parseHash(location.hash).name !== 'home') return;
    document.querySelectorAll('[data-hero]').forEach((el, i) => el.animate && el.animate(
      [{ opacity: 0, transform: 'translateY(36px)' }, { opacity: 1, transform: 'none' }],
      { duration: 1100, delay: i * 90, easing: EASE_OUT, fill: 'backwards' }
    ));
    const line = heroLineRef.current;
    line && line.animate && line.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], { duration: 900, delay: 500, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' });
  }, []);
  useEffect(() => { if (!loader) heroIntro(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- cart ----------
  const showToast = msg => {
    setToast({ msg, on: true });
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToast(t => ({ ...t, on: false })), 2200);
  };
  const saveCart = next => { writeStorage('hunarly-cart', JSON.stringify(next)); setCart(next); };
  const addToCart = useCallback((id, n = 1) => {
    const p = productById(id);
    if (!p) return;
    setCart(prev => { const next = { ...prev, [id]: (prev[id] || 0) + n }; writeStorage('hunarly-cart', JSON.stringify(next)); return next; });
    showToast(`${p.name} added to your cart`);
  }, []);
  const setQty = (id, q) => {
    const next = { ...cart };
    if (q <= 0) delete next[id]; else next[id] = q;
    saveCart(next);
  };

  const cartIds = Object.keys(cart).filter(k => cart[k] > 0 && productById(k));
  const cartCount = cartIds.reduce((a, k) => a + cart[k], 0);
  const subtotal = fmt(cartIds.reduce((a, k) => a + productById(k).price * cart[k], 0));
  const cartItems = cartIds.map(k => {
    const p = productById(k), q = cart[k];
    return { id: k, name: p.name, img: p.img, href: '#/product/' + k, makerName: makerById(p.maker).name, qty: q, lineTotal: fmt(p.price * q) };
  });

  // ---------- page ----------
  const key = routeKey(route);
  let page;
  switch (route.name) {
    case 'home': page = <Home vp={vp} onAdd={addToCart} heroLineRef={heroLineRef} />; break;
    case 'shop': page = <Shop filters={filters} setFilters={setFilters} onAdd={addToCart} isCompact={vp.isCompact} />; break;
    case 'product': page = <Product key={key} id={route.id} onAdd={addToCart} isCompact={vp.isCompact} />; break;
    case 'maker': page = <Maker key={key} id={route.id} onAdd={addToCart} />; break;
    case 'checking': page = <Checking isCompact={vp.isCompact} />; break;
    case 'bulk': page = <Bulk />; break;
    case 'sell': page = <Sell />; break;
    case 'checkout': page = <Checkout items={cartItems} subtotal={subtotal} />; break;
    default: page = <NotFound />;
  }

  return (
    <div className="app">
      <ArchClipDef />
      <a href="#main" className="skip-link" onClick={e => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      {loader && <Loader onReveal={heroIntro} onDone={() => setLoader(false)} />}
      <Header route={route} theme={theme} onToggleTheme={() => applyTheme(theme === 'dark' ? 'light' : 'dark', true)}
        cartCount={cartCount} onOpenCart={() => { setDrawerOpen(true); setMenuOpen(false); }}
        menuOpen={menuOpen} onToggleMenu={() => setMenuOpen(o => !o)} isNarrow={vp.isNarrow} progRef={progRef} />
      {menuOpen && <MobileMenu onNavigate={() => setMenuOpen(false)} />}
      <main id="main" tabIndex={-1} key={route.name}>{page}</main>
      <Footer isMobile={vp.isMobile} />
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} items={cartItems} subtotal={subtotal} setQty={setQty} />
      <div role="status" aria-live="polite" className={`toast ${toast.on ? 'is-on' : ''}`}>{toast.msg}</div>
      <Curtain curtainRef={curtainRef} lineRef={curtainLineRef} />
    </div>
  );
}
