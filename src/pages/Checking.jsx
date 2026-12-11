import { useEffect, useRef, useState } from 'react';
import HButton from '../components/HButton.jsx';
import Sk from '../components/Sk.jsx';
import { StepMarker } from '../components/Icons.jsx';
import { CHECK_STEPS } from '../data.js';

export default function Checking({ isCompact }) {
  const [active, setActive] = useState(0);
  const listRef = useRef(null);

  // The step crossing the middle of the viewport becomes active; on desktop the sticky photo follows it.
  useEffect(() => {
    const els = listRef.current ? listRef.current.querySelectorAll('[data-step]') : [];
    if (!els.length || !window.IntersectionObserver) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(+e.target.dataset.step); }), { rootMargin: '-42% 0px -42% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section aria-labelledby="ck-h" className="page-top page-top--intro">
        <div className="container page-intro">
          <h1 id="ck-h" className="h-page" style={{ maxWidth: '14ch' }}>How checking works</h1>
          <p className="lead lead--lg" style={{ maxWidth: '54ch' }}>Nothing goes straight from a workshop to your door. Every piece stops with our team in Lahore first, so what arrives matches what you saw.</p>
        </div>
      </section>
      <section aria-label="Steps" style={{ paddingBottom: 'clamp(60px,8vw,110px)' }}>
        <div className="container split split--420" style={{ alignItems: 'start', gap: 'clamp(32px,5vw,80px)' }}>
          {!isCompact && (
            <Sk className="ck-photo">
              {CHECK_STEPS.map((s, i) => (
                <img key={s.img} src={s.img} alt={s.alt} aria-hidden={i !== active}
                  style={{ objectPosition: s.pos || '50% 50%', opacity: i === active ? 1 : 0, transform: `scale(${i === active ? 1 : 1.05})` }} />
              ))}
            </Sk>
          )}
          <ol ref={listRef} className="ck-steps">
            {CHECK_STEPS.map((s, i) => (
              <li key={s.title} data-step={i} className="ck-step" style={{ opacity: isCompact || i === active ? 1 : 0.35 }}>
                <div className="ck-step-rail">
                  <StepMarker dot={i === active ? '#FF9A52' : 'transparent'} />
                  <div aria-hidden="true" className="ck-step-line" />
                </div>
                <div className="stack-12" style={{ paddingTop: 8 }}>
                  <h2 className="h-display" style={{ fontSize: 'clamp(26px,2.6vw,36px)', lineHeight: 1.1, fontStretch: '115%' }}>{s.title}</h2>
                  <p className="lead" style={{ maxWidth: '44ch' }}>{s.body}</p>
                  {isCompact && (
                    <Sk className="ck-inline">
                      <img src={s.img} alt={s.alt} loading="lazy"
                        style={{ objectPosition: s.pos || '50% 50%', opacity: i <= active ? 1 : 0, transform: `translateY(${i <= active ? 0 : 16}px)` }} />
                    </Sk>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-label="Payment and returns to maker" className="section section--pine section--md">
        <div className="container split split--380" style={{ alignItems: 'start', gap: 'clamp(36px,5vw,80px)' }}>
          <div className="stack-14">
            <h2 className="h-display" style={{ fontSize: 'clamp(28px,3.4vw,46px)', lineHeight: 1.06 }}>Makers get paid after the check.</h2>
            <p style={{ color: '#CFE0D4', maxWidth: '44ch' }}>Payment is released once a piece passes, so makers know their work has been looked at properly, and you know it was worth sending.</p>
          </div>
          <div className="stack-14">
            <h2 className="h-display lime" style={{ fontSize: 'clamp(28px,3.4vw,46px)', lineHeight: 1.06 }}>If a piece doesn't pass</h2>
            <p style={{ color: '#CFE0D4', maxWidth: '44ch' }}>It goes back to the maker with a note about what to fix. It only moves on to you once it matches the listing.</p>
            <div style={{ paddingTop: 12 }}><HButton label="Shop checked pieces" href="#/shop" variant="lime" arrow outline="#C8EC62" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
