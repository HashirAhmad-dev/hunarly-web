import { NAV } from '../data.js';

function ThemeIcon({ dark }) {
  return dark ? (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="4.5" stroke="currentColor" strokeWidth="1.5" /><path d="M11 1.5v3M11 17.5v3M1.5 11h3M17.5 11h3M4.3 4.3l2.1 2.1M15.6 15.6l2.1 2.1M4.3 17.7l2.1-2.1M15.6 6.4l2.1-2.1" stroke="currentColor" strokeWidth="1.5" /></svg>
  ) : (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M14.5 2.5a8.5 8.5 0 1 0 5 13.6A7 7 0 0 1 14.5 2.5Z" stroke="currentColor" strokeWidth="1.5" /><path d="M14.5 2.5a8.5 8.5 0 0 0-3 .6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" /></svg>
  );
}

export default function Header({ route, theme, onToggleTheme, cartCount, onOpenCart, menuOpen, onToggleMenu, isNarrow, progRef }) {
  const dark = theme === 'dark';
  return (
    <header className="site-header">
      <nav aria-label="Main" className="nav-pill">
        <a href="#/" aria-label="Hunarly home" className="brand">
          <span lang="ur" dir="rtl" className="brand-ur">ہنرلی</span>
          <span className="brand-en">Hunarly</span>
        </a>
        {!isNarrow && (
          <ul className="nav-links">
            {NAV.map(n => {
              const on = n.match.includes(route.name);
              return <li key={n.href}><a href={n.href} aria-current={on ? 'page' : undefined} className={on ? 'is-current' : ''}>{n.label}</a></li>;
            })}
          </ul>
        )}
        <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          <ThemeIcon dark={dark} />
        </button>
        <button type="button" className="icon-btn" onClick={onOpenCart}
          aria-label={cartCount ? `Open cart, ${cartCount} item${cartCount > 1 ? 's' : ''}` : 'Open cart, empty'}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M3.5 7.5h15L17 20H5L3.5 7.5Z" stroke="currentColor" strokeWidth="1.5" /><path d="M7.5 7.5V5.5h2v-2h3v2h2v2" stroke="currentColor" strokeWidth="1.5" /><path d="M6.5 12.5h9" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" /></svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
        {isNarrow && (
          <button type="button" className="icon-btn icon-btn--pine" onClick={onToggleMenu} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen
              ? <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.5" /></svg>
              : <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" /></svg>}
          </button>
        )}
        <div aria-hidden="true" className="nav-progress">
          <div className="dash-line" />
          <div ref={progRef} className="dash-line dash-line--accent" style={{ transformOrigin: '0 50%', transform: 'scaleX(0)' }} />
        </div>
      </nav>
    </header>
  );
}

export function MobileMenu({ onNavigate }) {
  const links = [...NAV, { label: 'Home', href: '#/' }];
  return (
    <div data-lenis-prevent="true" className="mobile-menu">
      {links.map((l, i) => (
        <a key={l.href} href={l.href} onClick={onNavigate} className={`mobile-menu-link ${i < links.length - 1 ? 'dash-bottom' : ''}`}>
          {l.label}
          {i < links.length - 1 && <svg width="22" height="18" viewBox="0 0 20 16" fill="none" aria-hidden="true"><path d="M2.5 8h14M11.5 3l5 5-5 5" stroke="var(--accent-ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </a>
      ))}
      <p lang="ur" dir="rtl" className="mobile-menu-ur">ہنر ہے، تو بکے گا!</p>
    </div>
  );
}
