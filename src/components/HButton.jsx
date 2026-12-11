import { useEffect, useRef, useState } from 'react';
import { Arrow } from './Icons.jsx';
import { reducedMotion } from '../lib/motion.js';

const VARIANTS = {
  pine: { bg: '#14503F', hbg: '#0E3B2F', fg: '#F2F5EF', bd: 'transparent' },
  lime: { bg: '#C8EC62', hbg: '#D6F27F', fg: '#0E3B2F', bd: 'transparent' },
  ghost: { bg: 'transparent', hbg: 'var(--tint)', fg: 'var(--ink)', bd: 'var(--ink)' },
  ghostInk: { bg: 'rgba(242,245,239,.45)', hbg: 'rgba(242,245,239,.8)', fg: '#10271F', bd: '#10271F' },
  ghostLight: { bg: 'transparent', hbg: 'rgba(232,240,227,.1)', fg: '#F2F5EF', bd: 'rgba(242,245,239,.7)' }
};

// Outline path around the button: a pill, or an arch (rounded top, square-ish bottom).
function outlinePath(W, H, shape) {
  if (W <= 0 || H <= 0) return ['', 0];
  if (shape === 'arch') {
    const R = Math.min(H * 0.72, W / 2), b = Math.min(8, H / 4);
    const d = `M0 ${H - b}V${R}A${R} ${R} 0 0 1 ${R} 0H${W - R}A${R} ${R} 0 0 1 ${W} ${R}V${H - b}A${b} ${b} 0 0 1 ${W - b} ${H}H${b}A${b} ${b} 0 0 1 0 ${H - b}Z`;
    const L = 2 * (H - b - R) + Math.PI * R + (W - 2 * R) + Math.PI * b + (W - 2 * b);
    return [d, Math.ceil(L) + 2];
  }
  const r = H / 2;
  const d = `M${r} 0H${W - r}A${r} ${r} 0 0 1 ${W - r} ${H}H${r}A${r} ${r} 0 0 1 ${r} 0Z`;
  return [d, Math.ceil(2 * (W - 2 * r) + 2 * Math.PI * r) + 2];
}

/**
 * The site's main button. Renders a link when `href` is set, otherwise a <button>.
 * On hover two outlines draw themselves around it and it gently follows the mouse.
 */
export default function HButton({
  label = 'Continue', href, variant = 'pine', shape = 'pill', size = 'md', arrow = false,
  full = false, outline, type = 'button', disabled = false, onClick, ariaLabel, magnetic = true
}) {
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const [hover, setHover] = useState(false);
  const [dim, setDim] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    const measure = () => setDim(d => (d.w === el.offsetWidth && d.h === el.offsetHeight ? d : { w: el.offsetWidth, h: el.offsetHeight }));
    measure();
    const ro = window.ResizeObserver ? new ResizeObserver(measure) : null;
    ro && ro.observe(el);
    document.fonts && document.fonts.ready.then(measure);
    return () => ro && ro.disconnect();
  }, [href, disabled]);

  const V = VARIANTS[variant] || VARIANTS.pine;
  const hov = hover && !disabled;
  const h = size === 'sm' ? 44 : 54;
  const R = Math.round(h * 0.72);
  const { w, h: mh } = dim;
  const [p1, l1] = outlinePath(w + 10, mh + 10, shape);
  const [p2, l2] = outlinePath(w + 18, mh + 18, shape);
  const isLink = !!href && !disabled;

  const enter = () => setHover(true);
  const leave = () => { setHover(false); if (wrapRef.current) wrapRef.current.style.transform = ''; };
  const move = e => {
    if (reducedMotion || e.pointerType !== 'mouse' || disabled || !magnetic) return;
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.22, dy = (e.clientY - r.top - r.height / 2) * 0.32;
    el.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
  };
  const click = e => { if (disabled) { e.preventDefault(); return; } onClick && onClick(e); };

  const style = {
    minHeight: h, padding: `0 ${size === 'sm' ? 18 : 26}px`,
    borderRadius: shape === 'arch' ? `${R}px ${R}px 8px 8px` : 999,
    background: hov ? V.hbg : V.bg, color: V.fg, boxShadow: `inset 0 0 0 1.5px ${V.bd}`,
    fontSize: size === 'sm' ? 15 : 16,
    cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1
  };
  const inner = (
    <>
      <span>{label}</span>
      {arrow && <Arrow style={{ flex: 'none', overflow: 'visible', transform: `translateX(${hov ? 4 : 0}px)`, transition: 'transform .45s cubic-bezier(.16,1,.3,1)' }} />}
    </>
  );
  const common = { ref: btnRef, className: 'hbtn', style, onClick: click, onFocus: enter, onBlur: leave, 'aria-label': ariaLabel };
  const stroke = outline || 'var(--accent-ink)';

  return (
    <span ref={wrapRef} className="hbtn-wrap" style={{ width: full ? '100%' : 'auto' }}
      onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave}>
      {isLink
        ? <a href={href} {...common}>{inner}</a>
        : <button type={type} disabled={disabled} {...common}>{inner}</button>}
      <svg aria-hidden="true" className="hbtn-outline" style={{ left: -5, top: -5, width: w + 10, height: mh + 10 }}>
        <path d={p1} fill="none" strokeWidth="1.5" style={{ stroke, strokeDasharray: l1, strokeDashoffset: hov ? 0 : l1, transition: 'stroke-dashoffset .75s cubic-bezier(.65,0,.35,1)' }} />
      </svg>
      <svg aria-hidden="true" className="hbtn-outline" style={{ left: -9, top: -9, width: w + 18, height: mh + 18 }}>
        <path d={p2} fill="none" strokeWidth="1.5" style={{ stroke, strokeDasharray: l2, strokeDashoffset: hov ? 0 : l2, transition: 'stroke-dashoffset .75s cubic-bezier(.65,0,.35,1) .08s' }} />
      </svg>
    </span>
  );
}
