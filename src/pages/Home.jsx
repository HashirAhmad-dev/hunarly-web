import { useEffect, useRef, useState } from 'react';
import HButton from '../components/HButton.jsx';
import Sk from '../components/Sk.jsx';
import { ProductGrid } from '../components/ProductCard.jsx';
import WindowSequence, { WindowStill } from '../components/WindowSequence.jsx';
import { Arrow, ArchOutlines, StepMarker, Underline } from '../components/Icons.jsx';
import { CATS, MAKERS, FEATURED_IDS, HOME_STEPS, productById, toCard } from '../data.js';
import { reducedMotion } from '../lib/motion.js';

const HERO_ALT = "Hamza paints a view of Lahore's old city at his easel in a sunlit room";

function HeroCopy({ mobile, lineRef }) {
  return (
    <>
      <span data-hero="true" className="badge badge--lime">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1l6 6-6 6-6-6z" stroke="currentColor" strokeWidth="1.5" /></svg>
        Launching first in Lahore
      </span>
      <h1 data-hero="true" className={`hero-title ${mobile ? 'hero-title--m' : ''}`}>
        Talent this good shouldn't stay <span className="hero-hidden">hidden.<Underline svgRef={lineRef} /></span>
      </h1>
      <p data-hero="true" className="hero-sub">Paintings, embroidery and woodwork straight from Pakistani makers. Our team checks every piece before it ships.</p>
      <div data-hero="true" className="hero-ctas">
        <HButton label="Shop the makers" href="#/shop" arrow shape="arch" outline="#14503F" />
        <HButton label="Sell on Hunarly" href="#/sell" variant="ghostInk" outline="#14503F" />
      </div>
    </>
  );
}

// Phones and portrait tablets get the stacked hero, so the headline never sits on top of the painter.
function Hero({ stacked, lineRef }) {
  if (stacked) {
    return (
      <section aria-label="Welcome to Hunarly" className="hero-m">
        <div className="hero-m-copy"><HeroCopy mobile lineRef={lineRef} /></div>
        <img src="/img/hero-mobile.webp" alt={HERO_ALT} fetchpriority="high" className="hero-m-img" />
      </section>
    );
  }
  return (
    <section aria-label="Welcome to Hunarly" className="hero">
      <img src="/img/hero-desktop.webp" alt={HERO_ALT} fetchpriority="high" className="hero-img" />
      <div aria-hidden="true" className="hero-wash" />
      <div className="hero-inner">
        <div className="hero-copy"><HeroCopy lineRef={lineRef} /></div>
      </div>
    </section>
  );
}

function Marquee() {
  const ref = useRef(null);
  const anim = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || !el.animate) return;
    anim.current = el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 42000, iterations: Infinity });
    return () => anim.current && anim.current.cancel();
  }, []);
  const pause = () => anim.current && anim.current.pause();
  const play = () => anim.current && anim.current.play();
  // Four copies so the -50% loop is seamless on wide screens; only the first copy is focusable.
  const items = [];
  for (let k = 0; k < 4; k++) CATS.forEach(c => items.push({ ...c, k }));
  return (
    <section aria-label="Shop by category" className="marquee">
      <div aria-hidden="true" className="marquee-rule" style={{ top: 8 }} />
      <div aria-hidden="true" className="marquee-rule" style={{ bottom: 8 }} />
      <div ref={ref} className="marquee-track" onMouseEnter={pause} onMouseLeave={play} onFocus={pause} onBlur={play}>
        {items.map(c => (
          <a key={c.id + c.k} href={'#/shop?cat=' + c.id} tabIndex={c.k === 0 ? 0 : -1} aria-hidden={c.k !== 0} className="marquee-item">
            {c.label}
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" style={{ flex: 'none' }}>
              <path d="M11 1l10 10-10 10L1 11zM11 5l6 6-6 6-6-6z" stroke="#C8EC62" strokeWidth="1.25" strokeLinejoin="round" />
              <path d="M11 8.5l2.5 2.5-2.5 2.5-2.5-2.5z" fill="#FF9A52" />
            </svg>
          </a>
        ))}
      </div>
    </section>
  );
}

function SectionHead({ id, title, lead, maxWidth = 640, children }) {
  return (
    <div data-reveal="true" className="section-head" style={{ maxWidth }}>
      <h2 id={id} className="h-display">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}

function Makers({ isMobile }) {
  return (
    <section aria-labelledby="makers-h" className="section section--tint">
      <div className="container">
        <SectionHead id="makers-h" title="Meet the people behind the pieces" lead="Every maker is verified and sells under their own name. You always know whose hands made it." />
        <div data-lenis-prevent-wheel="true" className="makers-row">
          {MAKERS.map((m, i) => (
            <a key={m.id} href={'#/maker/' + m.id} data-reveal="true" className="maker-card" style={{ marginTop: !isMobile && i % 2 ? 56 : 0 }}>
              <div className="arch-frame" style={{ padding: 11 }}>
                <ArchOutlines gap={5} />
                <Sk className="arch-clip"><img src={m.img} alt={m.alt} loading="lazy" className="zoom-img" /></Sk>
              </div>
              <div className="maker-card-body">
                <span className="maker-card-name">{m.name}</span>
                <span className="muted" style={{ fontSize: 15 }}>{m.craft}</span>
                <span className="maker-card-cta">Visit {m.pron} shop<Arrow w={18} h={14} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Checking() {
  return (
    <section aria-labelledby="check-h" className="section section--lg">
      <div className="container">
        <SectionHead id="check-h" title="Checked by hand before it ships" lead="Every order stops at our checking table in Lahore on its way to you." maxWidth={720} />
        <ol className="home-steps">
          {HOME_STEPS.map(s => (
            <li key={s.title} data-reveal="true" className="home-step">
              <Sk className="home-step-img"><img src={s.img} alt={s.alt} loading="lazy" style={{ objectPosition: s.pos }} /></Sk>
              <div className="home-step-marker">
                <div aria-hidden="true" className="home-step-rule" />
                <StepMarker dot={s.dot} style={{ position: 'relative', background: 'var(--bg)' }} />
              </div>
              <h3 className="h-step">{s.title}</h3>
              <p className="muted" style={{ maxWidth: '30ch' }}>{s.body}</p>
            </li>
          ))}
        </ol>
        <div data-reveal="true" className="home-steps-foot dash-top">
          <p style={{ fontWeight: 600, fontSize: 18 }}>Makers get paid after the check.</p>
          <a href="#/checking" className="link-dash">How checking works<Arrow /></a>
        </div>
      </div>
    </section>
  );
}

function Bulk() {
  const [mode, setMode] = useState('one');
  const one = mode === 'one';
  return (
    <section aria-labelledby="bulk-h" className="section section--surface">
      <div className="container split split--440">
        <Sk data-reveal="true" className="bulk-media">
          <img src="/img/bulk-one.webp" alt="" aria-hidden="true" loading="lazy" className="bulk-one"
            style={{ opacity: one ? 1 : 0, transform: `scale(${one ? 1 : 0.55})` }} />
          <img src="/img/bulk-event.webp" loading="lazy" className="bulk-event"
            alt={one ? 'Close-up of a single embroidered cushion on floor seating' : 'A courtyard set for an event with rows of embroidered cushions under marigold garlands'}
            style={{ opacity: one ? 0 : 1, transform: one ? 'scale(2.4) translate(-12%,-11.5%)' : 'scale(1) translate(0%,0%)' }} />
        </Sk>
        <div data-reveal="true" className="stack-24" style={{ alignItems: 'flex-start' }}>
          <h2 id="bulk-h" className="h-display">One frame or <span style={{ color: '#E2701F' }}>fifty</span> cushions.</h2>
          <div role="group" aria-label="Order size" className="toggle">
            <span aria-hidden="true" className="toggle-pill" style={{ transform: `translateX(${one ? '0%' : '100%'})` }} />
            <button type="button" onClick={() => setMode('one')} aria-pressed={one} className={one ? 'is-on' : ''}>Just one</button>
            <button type="button" onClick={() => setMode('fifty')} aria-pressed={!one} className={!one ? 'is-on' : ''}>Fifty or more</button>
          </div>
          {one ? (
            <div className="bulk-copy">
              <h3 className="h-sub">One cushion for your sofa</h3>
              <p className="muted" style={{ maxWidth: '44ch' }}>Buying a single piece? It goes through the same check as any big order, then ships straight to your door.</p>
              <HButton label="Browse the shop" href="#/shop" variant="ghost" arrow />
            </div>
          ) : (
            <div className="bulk-copy">
              <h3 className="h-sub">Fifty for a wedding, office or café</h3>
              <p className="muted" style={{ maxWidth: '44ch' }}>We plan the batch with the workshop, check every piece one by one, and confirm timings with you before anything is made.</p>
              <HButton label="Request a bulk quote" href="#/bulk" arrow />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const JAALI_L = 'm102.22 80.09 59.72-59.72-3.69-3.69L98.53 76.4l-11.3-11.3 59.72-59.72-3.69-3.69-59.72 59.72-46.58 46.58-33.68 33.68 33.68 33.68 46.58 46.58 59.72 59.72 3.69-3.69-59.72-59.72 11.3-11.3 59.72 59.72 3.69-3.69-59.72-59.72-3.7-3.7-42.89-42.89 14.99-14.99-14.99-14.99 42.89-42.89zm-38.99 61.58-11.3 11.3-11.3-11.3 11.3-11.3zm20.3-72.87 11.3 11.3-42.89 42.89-11.3-11.3zm-46.58 46.58 11.3 11.3-14.99 14.99 14.99 14.99-11.3 11.3-26.29-26.29zm46.58 99.16-42.89-42.89 11.3-11.3 42.89 42.89z';
const JAALI_R = 'M63 203.25 3.28 262.97l3.69 3.69 59.72-59.72 11.3 11.3-59.72 59.72 3.69 3.69 59.72-59.72 46.58-46.58 33.68-33.68-33.68-33.68-46.58-46.58L21.96 1.69l-3.69 3.69L77.99 65.1l-11.3 11.3L6.97 16.68l-3.69 3.69L63 80.09l3.7 3.7 42.89 42.89-14.99 14.99 14.99 14.99-42.89 42.89zm38.99-61.58 11.3-11.3 11.3 11.3-11.3 11.3zm-20.3 72.87-11.3-11.3 42.89-42.89 11.3 11.3zm46.58-46.58-11.3-11.3 14.99-14.99-14.99-14.99 11.3-11.3 26.29 26.29zM81.69 68.8l42.89 42.89-11.3 11.3L70.39 80.1z';

function SellBand({ isMobile }) {
  return (
    <section aria-labelledby="sell-band-h" className="sell-band">
      {!isMobile && (
        <>
          <div aria-hidden="true" className="sell-band-orn" style={{ left: 'clamp(14px,2.4vw,40px)' }}><svg viewBox="0 0 163.78 283.34"><path fill="#C8EC62" d={JAALI_L} /></svg></div>
          <div aria-hidden="true" className="sell-band-orn" style={{ right: 'clamp(14px,2.4vw,40px)' }}><svg viewBox="0 0 163.78 283.34"><path fill="#C8EC62" d={JAALI_R} /></svg></div>
        </>
      )}
      <div data-reveal="true" className="sell-band-inner" style={{ paddingInline: isMobile ? 24 : 'calc(clamp(48px,7vw,120px) + clamp(14px,2.4vw,40px) + 16px)' }}>
        <div className="sell-band-slogan">
          <svg aria-hidden="true" viewBox="0 0 15.6 112.98" className="bracket"><path fill="#C8EC62" d="m0 53.8 13.6-13.59V0h2v41.04L1.88 54.76 15.6 68.47v44.51h-2V69.3L0 55.71V53.8z" /></svg>
          <p lang="ur" dir="rtl" className="urdu-slogan">ہنر ہے، تو بکے گا!</p>
          <svg aria-hidden="true" viewBox="0 0 15.6 112.98" className="bracket"><path fill="#C8EC62" d="M15.6 53.8 2 40.21V0H0v41.04l13.72 13.72L0 68.47v44.51h2V69.3l13.6-13.59V53.8z" /></svg>
        </div>
        <h2 id="sell-band-h" className="h-display" style={{ fontSize: 'clamp(30px,3.8vw,52px)', lineHeight: 1.06 }}>Make it. We'll get it seen.</h2>
        <p className="lead" style={{ color: '#CFE0D4', maxWidth: '46ch' }}>Sell under your own name. We handle pickup, the check and delivery, and pay you after the check.</p>
        <div style={{ paddingTop: 10 }}><HButton label="Apply to sell" href="#/sell" variant="lime" shape="arch" arrow outline="#C8EC62" /></div>
      </div>
    </section>
  );
}

export default function Home({ vp, onAdd, heroLineRef }) {
  const featured = FEATURED_IDS.map(id => toCard(productById(id)));
  return (
    <>
      <Hero stacked={vp.isMobile || (vp.vw < 1024 && vp.vh > vp.vw)} lineRef={heroLineRef} />
      <Marquee />
      {reducedMotion ? <WindowStill /> : <WindowSequence vw={vp.vw} vh={vp.vh} isMobile={vp.isMobile} />}
      <section aria-labelledby="featured-h" className="section section--featured">
        <div className="container">
          <div data-reveal="true" className="featured-head">
            <h2 id="featured-h" className="h-display" style={{ maxWidth: '14ch' }}>Fresh from the workshops</h2>
            <a href="#/shop" className="link-dash">See the whole shop<Arrow /></a>
          </div>
          <ProductGrid products={featured} onAdd={onAdd} cols={4} reveal />
        </div>
      </section>
      <Makers isMobile={vp.isMobile} />
      <Checking />
      <Bulk />
      <SellBand isMobile={vp.isMobile} />
    </>
  );
}
